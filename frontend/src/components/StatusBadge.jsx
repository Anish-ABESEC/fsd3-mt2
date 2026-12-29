function StatusBadge({ status }) {
  const normalized = (status || 'Open').toLowerCase();

  const variantMap = {
    open: 'badge-status-open',
    claimed: 'badge-status-claimed',
    returned: 'badge-status-returned',
    lost: 'badge-type-lost',
    found: 'badge-type-found',
  };

  const className = variantMap[normalized] || 'badge-status-open';

  return (
    <span className={`badge ${className}`}>
      <span className="badge-dot" aria-hidden="true" />
      {status || 'Open'}
    </span>
  );
}

export default StatusBadge;
