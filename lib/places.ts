const HYDERABAD = { latitude: 17.385, longitude: 78.4867 };

export function placesConfigured() {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY);
}

function placesKey() {
  return process.env.GOOGLE_PLACES_API_KEY || "";
}

function region() {
  return process.env.GOOGLE_PLACES_DEFAULT_REGION || "IN";
}

function maxResults() {
  return Math.min(Number(process.env.GOOGLE_PLACES_MAX_RESULTS || 8), 8);
}

export type PlaceSuggestion = {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
};

export type PlaceDetails = {
  placeId: string;
  city: string;
  area: string;
  address: string;
  pin: string;
};

export async function autocompletePlaces(query: string): Promise<PlaceSuggestion[]> {
  if (!placesConfigured() || query.trim().length < 2) return [];
  const response = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": placesKey(),
      "X-Goog-FieldMask": "suggestions.placePrediction.placeId,suggestions.placePrediction.text,suggestions.placePrediction.structuredFormat",
    },
    body: JSON.stringify({
      input: query.trim(),
      includedRegionCodes: [region().toLowerCase()],
      locationBias: {
        circle: { center: HYDERABAD, radius: 50000 },
      },
    }),
  });

  if (response.ok) {
    const payload = (await response.json()) as {
      suggestions?: {
        placePrediction?: {
          placeId?: string;
          text?: { text?: string };
          structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
        };
      }[];
    };
    return (payload.suggestions || [])
      .map((item) => item.placePrediction)
      .filter((item): item is NonNullable<typeof item> => Boolean(item?.placeId))
      .slice(0, maxResults())
      .map((item) => ({
        placeId: item.placeId || "",
        description: item.text?.text || "",
        mainText: item.structuredFormat?.mainText?.text || item.text?.text || "",
        secondaryText: item.structuredFormat?.secondaryText?.text || "",
      }));
  }

  const fallback = new URL("https://maps.googleapis.com/maps/api/place/autocomplete/json");
  fallback.searchParams.set("input", query.trim());
  fallback.searchParams.set("key", placesKey());
  fallback.searchParams.set("components", `country:${region().toLowerCase()}`);
  fallback.searchParams.set("location", `${HYDERABAD.latitude},${HYDERABAD.longitude}`);
  fallback.searchParams.set("radius", "50000");
  const legacy = await fetch(fallback);
  const payload = (await legacy.json()) as {
    predictions?: { place_id?: string; description?: string; structured_formatting?: { main_text?: string; secondary_text?: string } }[];
  };
  return (payload.predictions || []).slice(0, maxResults()).map((item) => ({
    placeId: item.place_id || "",
    description: item.description || "",
    mainText: item.structured_formatting?.main_text || item.description || "",
    secondaryText: item.structured_formatting?.secondary_text || "",
  }));
}

function component(components: { longText?: string; long_name?: string; types?: string[] }[], type: string) {
  const match = components.find((item) => item.types?.includes(type));
  return match?.longText || match?.long_name || "";
}

export async function placeDetails(placeId: string): Promise<PlaceDetails | null> {
  if (!placesConfigured() || !placeId) return null;
  const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
    headers: {
      "X-Goog-Api-Key": placesKey(),
      "X-Goog-FieldMask": "id,formattedAddress,addressComponents,displayName",
    },
  });
  if (response.ok) {
    const payload = (await response.json()) as {
      id?: string;
      formattedAddress?: string;
      displayName?: { text?: string };
      addressComponents?: { longText?: string; types?: string[] }[];
    };
    const components = payload.addressComponents || [];
    const city =
      component(components, "locality") ||
      component(components, "administrative_area_level_2") ||
      process.env.GOOGLE_PLACES_DEFAULT_CITY ||
      "Hyderabad";
    const area =
      component(components, "sublocality_level_1") ||
      component(components, "sublocality") ||
      component(components, "neighborhood") ||
      payload.displayName?.text ||
      "";
    return {
      placeId: payload.id || placeId,
      city,
      area,
      address: payload.formattedAddress || [area, city].filter(Boolean).join(", "),
      pin: component(components, "postal_code"),
    };
  }

  const fallback = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  fallback.searchParams.set("place_id", placeId);
  fallback.searchParams.set("key", placesKey());
  fallback.searchParams.set("fields", "formatted_address,address_component,name");
  const legacy = await fetch(fallback);
  const payload = (await legacy.json()) as {
    result?: {
      formatted_address?: string;
      name?: string;
      address_components?: { long_name?: string; types?: string[] }[];
    };
  };
  if (!payload.result) return null;
  const components = payload.result.address_components || [];
  const city =
    component(components, "locality") ||
    component(components, "administrative_area_level_2") ||
    process.env.GOOGLE_PLACES_DEFAULT_CITY ||
    "Hyderabad";
  const area =
    component(components, "sublocality_level_1") ||
    component(components, "sublocality") ||
    component(components, "neighborhood") ||
    payload.result.name ||
    "";
  return {
    placeId,
    city,
    area,
    address: payload.result.formatted_address || [area, city].filter(Boolean).join(", "),
    pin: component(components, "postal_code"),
  };
}
