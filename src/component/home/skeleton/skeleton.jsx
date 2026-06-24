// component/skeleton/SkeletonLoader.jsx
import React from 'react';
import '../skeleton/skeleton.css';

const SkeletonLoader = ({ isLoading, children }) => {
  if (!isLoading) return <>{children}</>;

  return (
    <div className="sk-stage">
      {/* Hero Skeleton */}
      <div className="sk-card type-hero">
        <div className="card-body">
          <div className="sk animate shimmer sk-line w-30" style={{ height: '24px' }} />
          <div className="sk animate shimmer sk-line w-70" style={{ height: '60px' }} />
          <div className="sk animate shimmer sk-line w-50" style={{ height: '24px' }} />
          <div style={{ height: '16px' }} />
          <div className="sk animate shimmer sk-line w-40" style={{ height: '48px' }} />
        </div>
      </div>

      {/* Content Grid */}
      <div className="sk-stage sk-grid">
        <div className="sk-card type-profile size-sm">
          <div className="card-body">
            <div className="sk animate shimmer sk-avatar" />
            <div className="sk animate shimmer sk-line w-60" />
            <div className="sk animate shimmer sk-line w-40" />
            <div style={{ height: '8px' }} />
            <div className="sk animate shimmer sk-line w-80" />
            <div className="sk animate shimmer sk-line w-70" />
            <div className="sk animate shimmer sk-line w-60" />
          </div>
        </div>
        <div className="sk-card type-profile size-sm">
          <div className="card-body">
            <div className="sk animate shimmer sk-avatar" />
            <div className="sk animate shimmer sk-line w-60" />
            <div className="sk animate shimmer sk-line w-40" />
            <div style={{ height: '8px' }} />
            <div className="sk animate shimmer sk-line w-80" />
            <div className="sk animate shimmer sk-line w-70" />
            <div className="sk animate shimmer sk-line w-60" />
          </div>
        </div>
        <div className="sk-card type-profile size-sm">
          <div className="card-body">
            <div className="sk animate shimmer sk-avatar" />
            <div className="sk animate shimmer sk-line w-60" />
            <div className="sk animate shimmer sk-line w-40" />
            <div style={{ height: '8px' }} />
            <div className="sk animate shimmer sk-line w-80" />
            <div className="sk animate shimmer sk-line w-70" />
            <div className="sk animate shimmer sk-line w-60" />
          </div>
        </div>
      </div>

      {/* Footer Skeleton */}
      <div className="sk-card type-footer">
        <div className="card-body">
          <div className="sk animate shimmer sk-line w-30" />
          <div className="sk animate shimmer sk-line w-20" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;