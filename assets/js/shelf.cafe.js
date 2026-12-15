function initializeShelfVotes() {
  document.querySelectorAll('.vote-on-shelf').forEach(el => {
    const url = el.getAttribute('data-url') || location.href.split('#')[0];
    fetch(`https://shelf.cafe/xrpc/getItems?url=${encodeURIComponent(url)}`)
      .then(r => r.json())
      .then(d => {
        const items = d?.data?.items ?? [];
        if (!items.length) {
          el.innerHTML = `<a href="https://shelf.cafe/items/new?url=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer" title="post on shelf.cafe" class="invert-link">0\u25B2</a>`;
          return;
        }
        const item = el.getAttribute('data-link') === 'newest'
          ? items[0]
          : items.reduce((a, b) => (b.vote_count > a.vote_count ? b : a));
        el.innerHTML = `
        <a href="${item.shelf_url}" target="_blank" rel="noopener noreferrer" title="vote on shelf.cafe" class="invert-link">
          ${item.vote_count || ''}\u25B2
        </a>`;
      })
      .catch(() => el.remove());
  });
}

initializeShelfVotes();
