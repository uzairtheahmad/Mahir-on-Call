// Copy-to-clipboard for every .copy-btn on the page (see components/ui/CopyButton.astro).
  // One listener for every copy button on the page.
  {
    const live = document.createElement('div');
    live.className = 'visually-hidden';
    live.setAttribute('aria-live', 'polite');
    document.body.append(live);

    const copy = async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Older browsers / non-secure pages.
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        document.body.append(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      }
    };

    document.addEventListener('click', async (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.copy-btn');
      if (!btn) return;
      e.preventDefault();
      const ok = await copy(btn.dataset.copy || '');
      if (!ok) return;
      btn.classList.add('done');
      live.textContent = `Copied ${btn.dataset.copy}`;
      clearTimeout(Number(btn.dataset.timer));
      btn.dataset.timer = String(window.setTimeout(() => btn.classList.remove('done'), 1800));
    });
  }
