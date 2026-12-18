(function () {
      
      var modules = [
        { id: 'marketplace', group: 'Discovery & Booking', name: 'Explore Services & Rate Cards', desc: 'Browse all 14 media genres, compare specs & reach' },
        { id: 'cart_checkout', group: 'Discovery & Booking', name: 'Campaign Bag & Checkout', desc: 'Add media slots, verify mobile at checkout & pay' },
        { id: 'adv_dashboard', group: 'Discovery & Booking', name: 'Advertiser Campaigns Dashboard', desc: 'Track active campaigns, proof-of-play & invoices' },
        { id: 'inventory_mgmt', group: 'Provider Operations', name: 'Inventory & Media Listings', desc: 'Create hoardings, mall screens & digital packages' },
        { id: 'calendar_avail', group: 'Provider Operations', name: 'Availability Calendar', desc: 'Block dates, manage hold periods & slot conflicts' },
        { id: 'enquiries_quotes', group: 'Provider Operations', name: 'Enquiries & Quotations', desc: 'Respond to brand RFQs & issue formal quotes' },
        { id: 'bookings_proof', group: 'Provider Operations', name: 'Bookings & Site Proof Upload', desc: 'Confirm orders & upload geo-tagged mounting proofs' },
        { id: 'partners_team', group: 'Provider Operations', name: 'Partner & Team Access', desc: 'Invite sub-vendors & assign site managers' },
        { id: 'kyc_moderation', group: 'Super Admin Governance', name: 'Provider KYC & Onboarding', desc: 'Verify GST, PAN & approve new media agencies' },
        { id: 'inventory_mod', group: 'Super Admin Governance', name: 'Inventory Moderation Queue', desc: 'Audit submitted listings before marketplace publish' },
        { id: 'escrow_payouts', group: 'Super Admin Governance', name: 'Escrow & Provider Payouts', desc: 'Release vendor settlements & resolve disputes' },
        { id: 'rbac_settings', group: 'Super Admin Governance', name: 'Roles, Features & Commission Rates', desc: 'Manage RBAC permissions & category fee tiers' }
      ];

      var defaultRoles = [
        {
          id: 'provider',
          name: 'Service Provider',
          accounts: '184 Accounts',
          badgeClass: 'bg-warning-bg text-on-warning-bg',
          icon: 'add_business',
          desc: 'Media owners listing hoardings, mall & digital screens and managing client bookings.',
          perms: {
            marketplace: [true, false, false],
            cart_checkout: [false, false, false],
            adv_dashboard: [false, false, false],
            inventory_mgmt: [true, true, false],
            calendar_avail: [true, true, false],
            enquiries_quotes: [true, true, true],
            bookings_proof: [true, true, false],
            partners_team: [true, true, false],
            kyc_moderation: [false, false, false],
            inventory_mod: [false, false, false],
            escrow_payouts: [true, false, false],
            rbac_settings: [false, false, false]
          }
        },
        {
          id: 'brand',
          name: 'Brand / Advertiser',
          accounts: '842 Accounts',
          badgeClass: 'bg-success-bg text-on-success-bg',
          icon: 'storefront',
          desc: 'Brands exploring verified rates, booking campaigns online & tracking live execution.',
          perms: {
            marketplace: [true, false, false],
            cart_checkout: [true, true, false],
            adv_dashboard: [true, true, false],
            inventory_mgmt: [false, false, false],
            calendar_avail: [true, false, false],
            enquiries_quotes: [true, true, false],
            bookings_proof: [true, false, true],
            partners_team: [false, false, false],
            kyc_moderation: [false, false, false],
            inventory_mod: [false, false, false],
            escrow_payouts: [false, false, false],
            rbac_settings: [false, false, false]
          }
        },
        {
          id: 'agency',
          name: 'Agency Partner',
          accounts: '246 Accounts',
          badgeClass: 'bg-info-bg text-on-info-bg',
          icon: 'handshake',
          desc: 'Media buying agencies planning multi-client campaigns, RFQs & partner access.',
          perms: {
            marketplace: [true, false, false],
            cart_checkout: [true, true, false],
            adv_dashboard: [true, true, false],
            inventory_mgmt: [true, false, false],
            calendar_avail: [true, false, false],
            enquiries_quotes: [true, true, true],
            bookings_proof: [true, false, true],
            partners_team: [true, true, false],
            kyc_moderation: [false, false, false],
            inventory_mod: [false, false, false],
            escrow_payouts: [false, false, false],
            rbac_settings: [false, false, false]
          }
        },
        {
          id: 'superadmin',
          name: 'Super Admin',
          accounts: '12 Accounts',
          badgeClass: 'bg-purple-bg text-on-purple-bg',
          icon: 'admin_panel_settings',
          desc: 'Full platform governance across KYC, inventory moderation, escrow payouts & RBAC.',
          perms: {
            marketplace: [true, true, true],
            cart_checkout: [true, true, true],
            adv_dashboard: [true, true, true],
            inventory_mgmt: [true, true, true],
            calendar_avail: [true, true, true],
            enquiries_quotes: [true, true, true],
            bookings_proof: [true, true, true],
            partners_team: [true, true, true],
            kyc_moderation: [true, true, true],
            inventory_mod: [true, true, true],
            escrow_payouts: [true, true, true],
            rbac_settings: [true, true, true]
          }
        }
      ];

      var roles = JSON.parse(JSON.stringify(defaultRoles));
      try {
        var saved = localStorage.getItem('adpinz_rbac_roles_v1');
        if (saved) {
          var parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length) roles = parsed;
        }
      } catch (e) {}

      var activeRoleId = roles[0].id;
      var rolesListEl = document.getElementById('roles-list');
      var matrixTbody = document.getElementById('feature-matrix-tbody');
      var roleTitleEl = document.getElementById('selected-role-title');
      var roleBadgeEl = document.getElementById('selected-role-badge');
      var roleDescEl = document.getElementById('selected-role-desc');
      var kpiRoleCountEl = document.getElementById('kpi-role-count');

      function showToast(msg) {
        var toast = document.getElementById('admin-toast');
        var text = document.getElementById('admin-toast-text');
        if (!toast || !text) return;
        text.textContent = msg;
        toast.classList.remove('hidden');
        toast.classList.add('flex');
        setTimeout(function () {
          toast.classList.add('hidden');
          toast.classList.remove('flex');
        }, 2500);
      }

      function renderRoles() {
        kpiRoleCountEl.textContent = String(roles.length).padStart(2, '0');
        rolesListEl.innerHTML = roles.map(function (r) {
          var isSelected = r.id === activeRoleId;
          var enabledCount = Object.keys(r.perms).filter(function (k) { return r.perms[k] && r.perms[k][0]; }).length;
          return '<button type="button" data-role-id="' + r.id + '" class="role-item w-full text-left p-3.5 rounded-lg border transition-colors ' +
            (isSelected ? 'border-adpinz-yellow bg-adpinz-yellow-soft/60' : 'border-border bg-surface hover:bg-surface-subtle') + '">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div class="flex items-center gap-2.5">' +
                '<span class="w-9 h-9 rounded-lg ' + r.badgeClass + ' flex items-center justify-center shrink-0">' +
                  '<span class="material-symbols-outlined text-[18px]">' + r.icon + '</span>' +
                '</span>' +
                '<div>' +
                  '<p class="font-title text-title-md text-on-surface">' + r.name + '</p>' +
                  '<p class="font-caption text-caption text-on-surface-muted">' + r.accounts + ' · ' + enabledCount + '/12 modules</p>' +
                '</div>' +
              '</div>' +
              '<span class="material-symbols-outlined text-[18px] ' + (isSelected ? 'text-on-adpinz-yellow' : 'text-on-surface-muted') + '">' +
                (isSelected ? 'check_circle' : 'chevron_right') +
              '</span>' +
            '</div>' +
          '</button>';
        }).join('');

        rolesListEl.querySelectorAll('.role-item').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeRoleId = btn.getAttribute('data-role-id');
            renderRoles();
            renderMatrix();
          });
        });
      }

      function renderMatrix() {
        var role = roles.find(function (r) { return r.id === activeRoleId; }) || roles[0];
        roleTitleEl.textContent = role.name;
        roleBadgeEl.textContent = role.accounts;
        roleBadgeEl.className = 'px-2.5 py-0.5 rounded-full font-label text-caption ' + role.badgeClass;
        roleDescEl.textContent = role.desc;

        var lastGroup = '';
        var html = '';
        modules.forEach(function (mod) {
          if (mod.group !== lastGroup) {
            lastGroup = mod.group;
            html += '<tr class="bg-surface-subtle/70"><td colspan="4" class="py-2 px-5 font-label text-label-sm text-on-surface-muted uppercase">' + mod.group + '</td></tr>';
          }
          var p = role.perms[mod.id] || [false, false, false];
          html += '<tr>' +
            '<td class="py-3.5 px-5">' +
              '<p class="font-title text-title-md text-on-surface">' + mod.name + '</p>' +
              '<p class="font-caption text-caption text-on-surface-muted">' + mod.desc + '</p>' +
            '</td>' +
            [0, 1, 2].map(function (colIdx) {
              return '<td class="py-3.5 px-4 text-center">' +
                '<input type="checkbox" data-mod="' + mod.id + '" data-col="' + colIdx + '" ' + (p[colIdx] ? 'checked' : '') +
                ' class="perm-checkbox w-4 h-4 rounded border-border text-adpinz-yellow focus:ring-adpinz-yellow cursor-pointer" />' +
              '</td>';
            }).join('') +
          '</tr>';
        });
        matrixTbody.innerHTML = html;

        matrixTbody.querySelectorAll('.perm-checkbox').forEach(function (cb) {
          cb.addEventListener('change', function () {
            var modId = cb.getAttribute('data-mod');
            var col = Number(cb.getAttribute('data-col'));
            if (!role.perms[modId]) role.perms[modId] = [false, false, false];
            role.perms[modId][col] = cb.checked;
            renderRoles();
          });
        });
      }

      document.getElementById('save-role-btn').addEventListener('click', function () {
        try {
          localStorage.setItem('adpinz_rbac_roles_v1', JSON.stringify(roles));
        } catch (e) {}
        var role = roles.find(function (r) { return r.id === activeRoleId; });
        showToast('Saved feature permissions for ' + (role ? role.name : 'role') + '.');
      });

      document.getElementById('reset-role-btn').addEventListener('click', function () {
        var def = defaultRoles.find(function (r) { return r.id === activeRoleId; });
        if (def) {
          var idx = roles.findIndex(function (r) { return r.id === activeRoleId; });
          if (idx !== -1) roles[idx].perms = JSON.parse(JSON.stringify(def.perms));
        }
        renderRoles();
        renderMatrix();
        showToast('Restored default permissions.');
      });

      var modal = document.getElementById('create-role-modal');
      document.getElementById('open-create-role-btn').addEventListener('click', function () { modal.hidden = false; });
      document.getElementById('close-role-modal-btn').addEventListener('click', function () { modal.hidden = true; });
      document.getElementById('cancel-role-modal-btn').addEventListener('click', function () { modal.hidden = true; });
      document.getElementById('create-role-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('new-role-name').value.trim();
        var desc = document.getElementById('new-role-desc').value.trim();
        if (!name) return;
        var id = 'custom_' + Date.now();
        var newPerms = {};
        modules.forEach(function (m) { newPerms[m.id] = [true, false, false]; });
        roles.push({
          id: id,
          name: name,
          accounts: '0 Accounts',
          badgeClass: 'bg-adpinz-yellow-soft text-on-adpinz-yellow',
          icon: 'person_add',
          desc: desc,
          perms: newPerms
        });
        activeRoleId = id;
        modal.hidden = true;
        document.getElementById('create-role-form').reset();
        renderRoles();
        renderMatrix();
        showToast('Created custom role "' + name + '".');
      });

      renderRoles();
      renderMatrix();
    })();
