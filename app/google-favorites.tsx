export default function GoogleFavorites() {
  return (
    <a
      href="https://www.google.com/preferences/favorites?q=www.hyaw.tech"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Add Hyaw Technologies to favorites on Google"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', border: '1px solid #dadce0', borderRadius: 24, background: '#fff', color: '#202124', fontSize: 13, fontWeight: 500, lineHeight: '20px', textDecoration: 'none', width: 'fit-content', maxWidth: '100%', boxSizing: 'border-box' }}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>
      Add to favorites on Google
    </a>
  );
}
