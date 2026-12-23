import { memo, useId, useState } from 'react'
import { getImage, photoAlt } from '../assets/images'
import useLanguage from '../hooks/useLanguage'
import iconMap from './iconMap'

// Shows the remote photo when one is configured and loads; otherwise renders built-in SVG artwork.
// The box always has a fixed aspect ratio (CSS), so loading never shifts the layout.
function SmartImage({ imageKey, alt = '', className = '', eager = false }) {
  const { src, icon, tone } = getImage(imageKey)
  const { lang } = useLanguage()
  const gradId = useId()
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const Icon = iconMap[icon] || iconMap.Hourglass
  const text = photoAlt(imageKey, lang) || alt
  const showPhoto = src && !failed

  return (
    <div className={`smart-image tone-${tone} ${className}`} role={showPhoto ? undefined : 'img'} aria-label={showPhoto ? undefined : text || undefined} aria-hidden={!showPhoto && !text ? true : undefined}>
      <div className="smart-image__art" aria-hidden="true">
        <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <radialGradient id={gradId} cx="50%" cy="38%" r="70%">
              <stop offset="0%" stopColor="var(--art-a)" stopOpacity=".55" />
              <stop offset="100%" stopColor="var(--art-b)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="200" height="120" fill={`url(#g-${imageKey})`} />
          <g fill="none" stroke="var(--art-a)" strokeOpacity=".35">
            <circle cx="100" cy="60" r="22" />
            <circle cx="100" cy="60" r="38" strokeDasharray="2 5" />
            <circle cx="100" cy="60" r="56" />
            <circle cx="100" cy="60" r="78" strokeOpacity=".15" />
          </g>
          <path d="M0 120 L40 92 L72 108 L120 80 L160 104 L200 88 V120Z" fill="#050912" fillOpacity=".55" />
        </svg>
        <Icon className="smart-image__icon" strokeWidth={1.2} />
      </div>
      {showPhoto && (
        <img
          src={src}
          alt={text}
          width="960"
          height="640"
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          className={loaded ? 'is-loaded' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

export default memo(SmartImage)
