(function () {
      
      const genres = [
        { id: 'Outdoor', name: 'Outdoor', icon: 'signpost', category: 'Outdoor', listings: 42, webNav: true, provider: true },
        { id: 'Indoor', name: 'Indoor', icon: 'storefront', category: 'Indoor', listings: 31, webNav: true, provider: true },
        { id: 'Digital', name: 'Digital', icon: 'devices', category: 'Digital', listings: 38, webNav: true, provider: true },
        { id: 'Airline/Airport', name: 'Airline/Airport', icon: 'flight', category: 'Indoor', listings: 14, webNav: true, provider: true },
        { id: 'Cinema', name: 'Cinema', icon: 'movie', category: 'Indoor', listings: 19, webNav: true, provider: true },
        { id: 'Influencer', name: 'Influencer', icon: 'record_voice_over', category: 'Digital', listings: 27, webNav: true, provider: true },
        { id: 'CTV', name: 'CTV', icon: 'connected_tv', category: 'Digital', listings: 11, webNav: true, provider: true },
        { id: 'Newspaper', name: 'Newspaper', icon: 'newspaper', category: 'Outdoor', listings: 16, webNav: true, provider: true },
        { id: 'Hyperlocal', name: 'Hyperlocal', icon: 'apartment', category: 'Indoor', listings: 22, webNav: true, provider: true },
        { id: 'BTL', name: 'BTL', icon: 'campaign', category: 'Outdoor', listings: 15, webNav: true, provider: true },
        { id: 'Radio', name: 'Radio', icon: 'radio', category: 'Digital', listings: 12, webNav: true, provider: true },
        { id: 'Sports', name: 'Sports', icon: 'sports_cricket', category: 'Outdoor', listings: 9, webNav: true, provider: true },
        { id: 'Television', name: 'Television', icon: 'tv', category: 'Digital', listings: 13, webNav: true, provider: true },
        { id: 'Impact Property', name: 'Impact Property', icon: 'subway', category: 'Outdoor', listings: 8, webNav: true, provider: true },
        { id: 'Digital PR', name: 'Digital PR', icon: 'article', category: 'Digital', listings: 10, webNav: true, provider: true }
      ];

      const categories = [
        {
          name: 'Outdoor',
          icon: 'featured_video',
          badgeClass: 'bg-adpinz-yellow-soft text-on-warning-bg border-adpinz-yellow-tint',
          services: [
            { name: 'Hoardings & Billboards', unit: 'per month', fee: '8%', active: true },
            { name: 'Unipoles', unit: 'per month', fee: '8%', active: true },
            { name: 'Bus Shelters', unit: 'per month', fee: '10%', active: true },
            { name: 'Transit Media', unit: 'per month', fee: '10%', active: true },
            { name: 'LED Billboards (DOOH)', unit: 'per week', fee: '12%', active: true },
            { name: 'Wall Branding', unit: 'per month', fee: '8%', active: true }
          ]
        },
        {
          name: 'Indoor',
          icon: 'apartment',
          badgeClass: 'bg-info-bg text-on-info-bg border-info-bg',
          services: [
            { name: 'Mall Advertising', unit: 'per month', fee: '10%', active: true },
            { name: 'Cinema Advertising', unit: 'per week', fee: '10%', active: true },
            { name: 'Retail Branding', unit: 'per month', fee: '10%', active: true },
            { name: 'Lift Advertising', unit: 'per month', fee: '12%', active: true },
            { name: 'Office Branding', unit: 'per month', fee: '10%', active: true },
            { name: 'Airport Advertising', unit: 'per month', fee: '12%', active: true }
          ]
        },
        {
          name: 'Digital',
          icon: 'laptop_mac',
          badgeClass: 'bg-purple-bg text-on-purple-bg border-purple-bg',
          services: [
            { name: 'Social Media Ads', unit: 'per campaign', fee: '12%', active: true },
            { name: 'Google Ads', unit: 'per campaign', fee: '12%', active: true },
            { name: 'YouTube Advertising', unit: 'per campaign', fee: '12%', active: true },
            { name: 'Influencer Marketing', unit: 'per deliverable', fee: '15%', active: true },
            { name: 'OTT / CTV Advertising', unit: 'per week', fee: '12%', active: true },
            { name: 'Website Banner Ads', unit: 'per month', fee: '10%', active: true }
          ]
        }
      ];

      const templates = {
        'Outdoor': [
          { label: 'Size (W x H)', type: 'Select', options: '60x20 ft, 40x20 ft, 30x10 ft', required: true, filter: true },
          { label: 'Media Type', type: 'Select', options: 'Static, Digital (DOOH)', required: true, filter: true },
          { label: 'Facing / Direction', type: 'Select', options: 'Towards Traffic, Both Sides', required: false, filter: false },
          { label: 'Illumination', type: 'Select', options: 'Backlit, Frontlit, Non-lit', required: true, filter: true },
          { label: 'Daily Impressions', type: 'Number', options: 'e.g. 65,000 / day', required: true, filter: false }
        ],
        'Indoor': [
          { label: 'Venue Type', type: 'Select', options: 'Shopping Mall, Tech Park, Residential', required: true, filter: true },
          { label: 'Screen / Kiosk Count', type: 'Number', options: 'e.g. 6 Screens', required: true, filter: false },
          { label: 'Display Format', type: 'Select', options: 'Digital Standee, Atrium Banner, Lift LED', required: true, filter: true },
          { label: 'Weekly Footfall', type: 'Number', options: 'e.g. 2.1L / wk', required: true, filter: true }
        ],
        'Airline/Airport': [
          { label: 'Terminal & Zone', type: 'Select', options: 'Departure, Arrival, Baggage Claim, Lounge', required: true, filter: true },
          { label: 'Display Format', type: 'Select', options: '4K Digital Wall, Backlit Lightbox, Aerobridge', required: true, filter: true },
          { label: 'Passenger Profile', type: 'Select', options: 'Domestic, International, Business Flyers', required: false, filter: true },
          { label: 'Monthly Flyers Reach', type: 'Number', options: 'e.g. 7.5L / wk', required: true, filter: false }
        ],
        'Cinema': [
          { label: 'Multiplex Chain', type: 'Select', options: 'PVR INOX, Cinepolis, AMB Cinemas', required: true, filter: true },
          { label: 'Screen Count', type: 'Number', options: 'e.g. 12 Screens', required: true, filter: false },
          { label: 'Ad Format', type: 'Select', options: '20s AV Spot, Mute Slide, Seat Branding', required: true, filter: true },
          { label: 'Movie Genre / Tier', type: 'Select', options: 'Blockbuster, IMAX, Gold Class', required: false, filter: true }
        ],
        'Influencer': [
          { label: 'Platform', type: 'Select', options: 'Instagram Reels, YouTube, LinkedIn', required: true, filter: true },
          { label: 'Creator Tier', type: 'Select', options: 'Nano, Micro (10K-100K), Macro', required: true, filter: true },
          { label: 'Deliverables', type: 'Select', options: '1 Reel + 2 Stories, Dedicated Video', required: true, filter: false },
          { label: 'Turnaround Days', type: 'Number', options: 'e.g. 5 Days', required: false, filter: true }
        ],
        'Digital': [
          { label: 'Channel', type: 'Select', options: 'Meta + Instagram, Google Search, YouTube', required: true, filter: true },
          { label: 'Campaign Objective', type: 'Select', options: 'Lead Gen, Brand Awareness, App Installs', required: true, filter: true },
          { label: 'Targeting Geography', type: 'Text', options: 'Pan-India, Metro Cities, Pin Codes', required: true, filter: false }
        ],
        'CTV': [
          { label: 'OTT Platform', type: 'Select', options: 'JioCinema, Disney+ Hotstar, SonyLIV', required: true, filter: true },
          { label: 'Spot Duration', type: 'Select', options: 'Non-Skippable 15s, 20s Mid-roll', required: true, filter: true },
          { label: 'Target Devices', type: 'Select', options: 'Smart TV, FireTV, Apple TV', required: false, filter: true }
        ],
        'Newspaper': [
          { label: 'Publication', type: 'Select', options: 'Times of India, Eenadu, Hindu', required: true, filter: true },
          { label: 'Edition / City', type: 'Text', options: 'Mumbai, Hyderabad, Delhi NCR', required: true, filter: true },
          { label: 'Ad Position', type: 'Select', options: 'Front Page Jacket, Page 3, Classified', required: true, filter: true }
        ],
        'Hyperlocal': [
          { label: 'Touchpoint', type: 'Select', options: 'Gated Society, RWA Notice Board, Gate Barrier', required: true, filter: true },
          { label: 'Societies Covered', type: 'Number', options: 'e.g. 25 Societies', required: true, filter: false },
          { label: 'Radius (km)', type: 'Number', options: 'e.g. 3 km', required: false, filter: true }
        ],
        'BTL': [
          { label: 'Activation Type', type: 'Select', options: 'Mall Kiosk, Canter Van, Corporate Pop-up', required: true, filter: true },
          { label: 'Stall Size', type: 'Select', options: '10x10 ft, 20x10 ft', required: true, filter: false },
          { label: 'Promoters Included', type: 'Number', options: 'e.g. 2 Promoters', required: false, filter: true }
        ],
        'Radio': [
          { label: 'Station', type: 'Select', options: 'Red FM, Radio Mirchi, Fever FM', required: true, filter: true },
          { label: 'Timeband', type: 'Select', options: 'Morning Drive, Evening Drive, All Day', required: true, filter: true },
          { label: 'Spot Duration', type: 'Select', options: '10s, 20s, RJ Mention', required: true, filter: false }
        ],
        'Sports': [
          { label: 'Tournament / Property', type: 'Select', options: 'T20 League, ISL, Marathon', required: true, filter: true },
          { label: 'Asset Type', type: 'Select', options: 'Perimeter LED, Jersey Patch, Broadcast Bug', required: true, filter: true }
        ],
        'Television': [
          { label: 'Channel Genre', type: 'Select', options: 'National News, GEC, Regional', required: true, filter: true },
          { label: 'Ad Format', type: 'Select', options: 'Aston Band, L-Band, 10s FCT', required: true, filter: true }
        ],
        'Impact Property': [
          { label: 'Property Type', type: 'Select', options: 'Metro Station Naming, Airport Walkway, Landmark Wrap', required: true, filter: true },
          { label: 'Minimum Tenure', type: 'Select', options: '3 Months, 6 Months, 12 Months', required: true, filter: true }
        ],
        'Digital PR': [
          { label: 'Publication Tier', type: 'Select', options: 'Tier-1 Business, Tech Media, Startup Press', required: true, filter: true },
          { label: 'Turnaround Time', type: 'Select', options: '48 Hours, 5 Business Days', required: true, filter: true }
        ]
      };

      let activeTemplateKey = 'Outdoor';

      function showToast(msg) {
        const toast = document.getElementById('catalog-toast');
        const msgEl = document.getElementById('catalog-toast-msg');
        if (!toast || !msgEl) return;
        msgEl.textContent = msg;
        toast.hidden = false;
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(function () { toast.hidden = true; }, 2800);
      }

      function persistConfig() {
        try {
          localStorage.setItem('adpinz_catalog_config_v1', JSON.stringify({
            genres: genres,
            categories: categories,
            templates: templates,
            updatedAt: new Date().toISOString()
          }));
        } catch (e) {}
      }

      function renderGenres(filterText) {
        const tbody = document.getElementById('genres-tbody');
        if (!tbody) return;
        const q = (filterText || '').toLowerCase().trim();
        const rows = genres.filter(function (g) {
          return !q || g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q);
        });
        tbody.innerHTML = rows.map(function (g, idx) {
          return '<tr data-genre-idx="' + idx + '">' +
            '<td class="py-3 px-4">' +
              '<div class="flex items-center gap-2.5">' +
                '<span class="w-8 h-8 rounded bg-adpinz-yellow-soft text-on-warning-bg inline-flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-[18px]">' + g.icon + '</span></span>' +
                '<span class="font-title text-title-md text-on-surface">' + g.name + '</span>' +
              '</div>' +
            '</td>' +
            '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-on-surface">' + g.category + '</span></td>' +
            '<td class="py-3 px-4 tabular-nums font-medium text-on-surface">' + g.listings + '</td>' +
            '<td class="py-3 px-4">' +
              '<button type="button" data-toggle-web="' + g.id + '" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ' + (g.webNav ? 'bg-success-bg text-on-success-bg' : 'bg-surface-subtle text-on-surface-muted border border-border') + '">' +
                '<span class="material-symbols-outlined text-[14px]">' + (g.webNav ? 'visibility' : 'visibility_off') + '</span>' +
                (g.webNav ? 'Visible' : 'Hidden') +
              '</button>' +
            '</td>' +
            '<td class="py-3 px-4">' +
              '<button type="button" data-toggle-provider="' + g.id + '" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm ' + (g.provider ? 'bg-info-bg text-on-info-bg' : 'bg-surface-subtle text-on-surface-muted border border-border') + '">' +
                '<span class="material-symbols-outlined text-[14px]">' + (g.provider ? 'check_circle' : 'block') + '</span>' +
                (g.provider ? 'Enabled' : 'Disabled') +
              '</button>' +
            '</td>' +
            '<td class="py-3 px-4 text-right">' +
              '<button type="button" data-open-template="' + g.id + '" class="inline-flex items-center gap-1 h-8 px-3 rounded border border-border bg-surface hover:bg-adpinz-yellow-soft font-label text-label-sm text-on-surface">' +
                '<span class="material-symbols-outlined text-[15px]">dynamic_form</span> Configure Fields' +
              '</button>' +
            '</td>' +
          '</tr>';
        }).join('');
        const kpi = document.getElementById('kpi-genres');
        if (kpi) kpi.textContent = String(genres.length).padStart(2, '0');
      }

      function renderCategories() {
        const grid = document.getElementById('category-cards-grid');
        if (!grid) return;
        let totalServices = 0;
        grid.innerHTML = categories.map(function (cat, cIdx) {
          totalServices += cat.services.length;
          const items = cat.services.map(function (srv, sIdx) {
            return '<li class="flex items-center justify-between py-2.5 border-b border-border-subtle last:border-b-0">' +
              '<div>' +
                '<p class="font-label text-label-md text-on-surface">' + srv.name + '</p>' +
                '<p class="font-caption text-caption text-on-surface-muted">Billing: ' + srv.unit + ' · Fee: ' + srv.fee + '</p>' +
              '</div>' +
              '<button type="button" data-toggle-srv="' + cIdx + ':' + sIdx + '" class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (srv.active ? 'bg-success-bg text-on-success-bg' : 'bg-surface-subtle text-on-surface-muted border border-border') + '">' +
                (srv.active ? 'Active' : 'Paused') +
              '</button>' +
            '</li>';
          }).join('');
          return '<article class="bg-surface border border-border rounded-md p-card-pad shadow-sm flex flex-col">' +
            '<div class="flex items-center justify-between pb-3 border-b border-border-subtle">' +
              '<div class="flex items-center gap-2.5">' +
                '<span class="w-9 h-9 rounded border inline-flex items-center justify-center ' + cat.badgeClass + '"><span class="material-symbols-outlined text-[20px]">' + cat.icon + '</span></span>' +
                '<div>' +
                  '<h3 class="font-headline text-headline-md text-on-surface">' + cat.name + ' Advertising</h3>' +
                  '<p class="font-caption text-caption text-on-surface-muted">' + cat.services.length + ' Mapped Services</p>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<ul class="flex-1 divide-y divide-border-subtle mt-2">' + items + '</ul>' +
          '</article>';
        }).join('');
        const kpi = document.getElementById('kpi-services');
        if (kpi) kpi.textContent = String(totalServices).padStart(2, '0');
      }

      function renderTemplates() {
        const list = document.getElementById('template-selector-list');
        const tbody = document.getElementById('template-fields-tbody');
        const titleEl = document.getElementById('selected-template-title');
        const badgeEl = document.getElementById('selected-template-badge');
        if (!list || !tbody) return;

        const keys = Object.keys(templates);
        list.innerHTML = keys.map(function (key) {
          const isActive = key === activeTemplateKey;
          return '<button type="button" data-select-tpl="' + key + '" class="w-full flex items-center justify-between px-3 py-2.5 rounded border text-left transition-colors ' + (isActive ? 'bg-adpinz-yellow-soft border-adpinz-yellow text-on-surface font-semibold' : 'bg-surface border-border text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle') + '">' +
            '<span class="font-label text-label-md">' + key + '</span>' +
            '<span class="px-2 py-0.5 rounded-full bg-surface border border-border font-caption text-caption tabular-nums text-on-surface">' + templates[key].length + '</span>' +
          '</button>';
        }).join('');

        const fields = templates[activeTemplateKey] || [];
        if (titleEl) titleEl.textContent = activeTemplateKey + ' — Listing Creation Schema';
        if (badgeEl) badgeEl.textContent = fields.length + ' Fields';

        tbody.innerHTML = fields.map(function (f, idx) {
          return '<tr>' +
            '<td class="py-3 px-4 font-label text-label-md text-on-surface">' + f.label + '</td>' +
            '<td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-surface-subtle border border-border font-caption text-caption text-on-surface">' + f.type + '</span></td>' +
            '<td class="py-3 px-4 font-body text-body-sm text-on-surface-muted">' + f.options + '</td>' +
            '<td class="py-3 px-4">' +
              '<button type="button" data-toggle-req="' + idx + '" class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (f.required ? 'bg-adpinz-yellow-tint text-on-warning-bg' : 'bg-surface-subtle text-on-surface-muted border border-border') + '">' +
                (f.required ? 'Required' : 'Optional') +
              '</button>' +
            '</td>' +
            '<td class="py-3 px-4">' +
              '<button type="button" data-toggle-flt="' + idx + '" class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (f.filter ? 'bg-success-bg text-on-success-bg' : 'bg-surface-subtle text-on-surface-muted border border-border') + '">' +
                (f.filter ? 'In Left Filter' : 'Form Only') +
              '</button>' +
            '</td>' +
          '</tr>';
        }).join('');
      }

      // Tab Switching
      function switchTab(tabName) {
        document.querySelectorAll('.catalog-tab').forEach(function (btn) {
          const active = btn.getAttribute('data-tab') === tabName;
          btn.setAttribute('aria-selected', String(active));
          btn.className = 'catalog-tab inline-flex items-center gap-2 h-9 px-4 rounded font-label text-label-md transition-colors ' +
            (active ? 'bg-adpinz-yellow text-on-adpinz-yellow' : 'bg-surface text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle');
        });
        document.getElementById('panel-genres').hidden = tabName !== 'genres';
        document.getElementById('panel-categories').hidden = tabName !== 'categories';
        document.getElementById('panel-templates').hidden = tabName !== 'templates';
      }

      document.querySelectorAll('.catalog-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          switchTab(btn.getAttribute('data-tab'));
        });
      });

      // Genre Table Actions
      document.getElementById('genres-tbody').addEventListener('click', function (e) {
        const webBtn = e.target.closest('[data-toggle-web]');
        const provBtn = e.target.closest('[data-toggle-provider]');
        const tplBtn = e.target.closest('[data-open-template]');
        if (webBtn) {
          const g = genres.find(function (x) { return x.id === webBtn.getAttribute('data-toggle-web'); });
          if (g) { g.webNav = !g.webNav; renderGenres(document.getElementById('genre-search').value); persistConfig(); showToast(g.name + ' website visibility updated.'); }
        } else if (provBtn) {
          const g = genres.find(function (x) { return x.id === provBtn.getAttribute('data-toggle-provider'); });
          if (g) { g.provider = !g.provider; renderGenres(document.getElementById('genre-search').value); persistConfig(); showToast(g.name + ' provider listing creation updated.'); }
        } else if (tplBtn) {
          const id = tplBtn.getAttribute('data-open-template');
          if (!templates[id]) templates[id] = [{ label: 'Format', type: 'Select', options: 'Standard, Premium', required: true, filter: true }];
          activeTemplateKey = id;
          renderTemplates();
          switchTab('templates');
        }
      });

      document.getElementById('genre-search').addEventListener('input', function (e) {
        renderGenres(e.target.value);
      });

      document.getElementById('category-cards-grid').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-toggle-srv]');
        if (!btn) return;
        const parts = btn.getAttribute('data-toggle-srv').split(':');
        const srv = categories[Number(parts[0])].services[Number(parts[1])];
        if (srv) {
          srv.active = !srv.active;
          renderCategories();
          persistConfig();
          showToast(srv.name + ' is now ' + (srv.active ? 'Active' : 'Paused') + '.');
        }
      });

      document.getElementById('template-selector-list').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-select-tpl]');
        if (!btn) return;
        activeTemplateKey = btn.getAttribute('data-select-tpl');
        renderTemplates();
      });

      document.getElementById('template-fields-tbody').addEventListener('click', function (e) {
        const reqBtn = e.target.closest('[data-toggle-req]');
        const fltBtn = e.target.closest('[data-toggle-flt]');
        if (reqBtn) {
          const f = templates[activeTemplateKey][Number(reqBtn.getAttribute('data-toggle-req'))];
          if (f) { f.required = !f.required; renderTemplates(); persistConfig(); }
        } else if (fltBtn) {
          const f = templates[activeTemplateKey][Number(fltBtn.getAttribute('data-toggle-flt'))];
          if (f) { f.filter = !f.filter; renderTemplates(); persistConfig(); }
        }
      });

      // Modal Helpers
      const modal = document.getElementById('catalog-modal');
      const modalTitle = document.getElementById('modal-title');
      const modalBody = document.getElementById('modal-body');
      let modalMode = 'genre';

      function openModal(mode) {
        modalMode = mode;
        if (mode === 'genre') {
          modalTitle.textContent = 'Add Media Genre';
          modalBody.innerHTML =
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Genre Name</label><input id="m-name" type="text" placeholder="e.g. EV Charging Media" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm" /></div>' +
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Parent Service Category</label><select id="m-cat" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm"><option>Outdoor</option><option>Indoor</option><option>Digital</option></select></div>';
        } else if (mode === 'service') {
          modalTitle.textContent = 'Add Service Under Category';
          modalBody.innerHTML =
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Service Category</label><select id="m-cat-idx" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm"><option value="0">Outdoor</option><option value="1">Indoor</option><option value="2">Digital</option></select></div>' +
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Service Name</label><input id="m-srv-name" type="text" placeholder="e.g. Drone Light Shows" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm" /></div>' +
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Billing Unit</label><input id="m-srv-unit" type="text" value="per campaign" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm" /></div>';
        } else {
          modalTitle.textContent = 'Add Field to ' + activeTemplateKey;
          modalBody.innerHTML =
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Field Label</label><input id="m-fld-label" type="text" placeholder="e.g. Minimum Booking Days" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm" /></div>' +
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Input Type</label><select id="m-fld-type" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm"><option>Select</option><option>Text</option><option>Number</option></select></div>' +
            '<div><label class="block font-label text-label-md text-on-surface mb-1">Options / Placeholder</label><input id="m-fld-opts" type="text" placeholder="e.g. 7 Days, 15 Days, 30 Days" class="w-full h-10 rounded border-border bg-surface font-body text-body-sm" /></div>';
        }
        modal.hidden = false;
      }

      document.getElementById('add-genre-btn').addEventListener('click', function () { openModal('genre'); });
      document.getElementById('add-service-btn').addEventListener('click', function () { openModal('service'); });
      document.getElementById('add-field-btn').addEventListener('click', function () { openModal('field'); });
      document.getElementById('modal-close').addEventListener('click', function () { modal.hidden = true; });
      document.getElementById('modal-cancel').addEventListener('click', function () { modal.hidden = true; });

      document.getElementById('modal-submit').addEventListener('click', function () {
        if (modalMode === 'genre') {
          const name = (document.getElementById('m-name').value || '').trim();
          const cat = document.getElementById('m-cat').value;
          if (!name) return;
          genres.push({ id: name, name: name, icon: 'category', category: cat, listings: 0, webNav: true, provider: true });
          templates[name] = [{ label: 'Format', type: 'Select', options: 'Standard, Premium', required: true, filter: true }];
          renderGenres('');
          renderTemplates();
          switchTab('genres');
          showToast('Genre "' + name + '" added & wired to website filters.');
        } else if (modalMode === 'service') {
          const cIdx = Number(document.getElementById('m-cat-idx').value);
          const name = (document.getElementById('m-srv-name').value || '').trim();
          const unit = (document.getElementById('m-srv-unit').value || 'per month').trim();
          if (!name) return;
          categories[cIdx].services.push({ name: name, unit: unit, fee: '10%', active: true });
          renderCategories();
          switchTab('categories');
          showToast('Service "' + name + '" added under ' + categories[cIdx].name + '.');
        } else {
          const label = (document.getElementById('m-fld-label').value || '').trim();
          const type = document.getElementById('m-fld-type').value;
          const opts = (document.getElementById('m-fld-opts').value || 'Standard').trim();
          if (!label) return;
          templates[activeTemplateKey].push({ label: label, type: type, options: opts, required: true, filter: true });
          renderTemplates();
          showToast('Field "' + label + '" added to ' + activeTemplateKey + ' template.');
        }
        persistConfig();
        modal.hidden = true;
      });

      document.getElementById('save-template-btn').addEventListener('click', function () {
        persistConfig();
        showToast(activeTemplateKey + ' listing template saved & synced.');
      });
      document.getElementById('sync-all-btn').addEventListener('click', function () {
        persistConfig();
        showToast('All genres, service categories & listing templates published to Website and Provider Portal.');
      });

      renderGenres('');
      renderCategories();
      renderTemplates();
      persistConfig();
    })();
