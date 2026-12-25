(function () {
  const side = document.getElementById('adm-side');
  if (!side) return;

  const targets = {
    dashboard: 'index.html',
    analytics: 'analytics.html',
    'tile-sizes': 'product_size.html',
    filters: 'filters.html',
    'surface-finishes': 'surface_finishes.html',
    'product-sku': 'product_sku.html',
    inquiries: 'inquiries.html',
    'generated-qr': 'generated_qr.html',
    'product-qr': 'product_qr.html',
    'room-library': 'room_library.html',
    'upload-room': 'upload_room.html',
    'design-saves': 'design_saves.html',
    downloads: 'downloads.html',
    'visualizer-settings': 'preview_settings.html',
    widget: 'widget_embed.html',
    'my-profile': 'company_profile.html',
    'add-ons': 'addons_credits.html',
    'current-plan': 'billing_history.html',
    support: 'support.html'
  };

  Object.keys(targets).forEach((name) => {
    side.querySelectorAll('[data-nav="' + name + '"]').forEach((link) => {
      link.setAttribute('href', targets[name]);
      link.removeAttribute('data-soon');
    });
  });

  const labels = {
    'tile-sizes': 'Tile size',
    'upload-room': 'Upload rooms',
    'current-plan': 'My Plan'
  };
  Object.keys(labels).forEach((name) => {
    side.querySelectorAll('[data-nav="' + name + '"]').forEach((link) => {
      const label = link.querySelector('span');
      if (label) label.textContent = labels[name];
    });
  });

  side.querySelectorAll(
    '[data-nav="product-labels"],' +
    '[data-nav="access-logs"],' +
    '[data-nav="lead-forms"],' +
    '[data-nav="team"]'
  ).forEach((link) => link.remove());

  side.querySelectorAll('a').forEach((link) => {
    const text = (link.textContent || '').trim();
    if (text === 'Get full access') link.setAttribute('href', 'plans.html');
  });
})();
