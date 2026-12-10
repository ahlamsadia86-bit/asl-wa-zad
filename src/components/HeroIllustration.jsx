export default function HeroIllustration() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 420 340">
        <rect width="420" height="340" rx="24" fill="#234d3c" />

        <circle className="hero-sun" cx="310" cy="95" r="43" fill="#e2bc7b" />

        {/* Desert landscape */}
        <path d="M0 210 Q110 130 220 210 T420 190 V340 H0Z" fill="#b58e5c" />

        <path d="M0 270 Q130 180 260 265 T420 230 V340 H0Z" fill="#e4c995" />

        {/* Palm trunk */}
        <path
          d="M125 285 Q155 180 150 105"
          stroke="#795536"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
        />

        {/* Animated palm leaves */}
        <g className="hero-palm-leaves" fill="#87a980">
          <path d="M150 110 Q85 40 35 105 Q95 82 150 110Z" />
          <path d="M150 110 Q78 5 75 48 Q120 70 150 110Z" />
          <path d="M150 110 Q145 18 190 30 Q165 75 150 110Z" />
          <path d="M150 110 Q230 35 280 90 Q212 75 150 110Z" />
          <path d="M150 110 Q245 85 260 150 Q208 110 150 110Z" />
          <path d="M150 110 Q65 95 55 160 Q100 115 150 110Z" />
        </g>

        {/* Dates */}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={138 + i * 7}
            cy={128 + (i % 2) * 10}
            rx="5"
            ry="9"
            fill="#c9954d"
          />
        ))}

        {/* Local provisions basket */}
        <g className="hero-basket">
          <path
            d="M245 245 Q280 175 325 245"
            fill="none"
            stroke="#795536"
            strokeWidth="9"
          />

          <rect x="285" y="185" width="26" height="65" rx="7" fill="#b97829" />

          <rect x="291" y="173" width="14" height="15" rx="3" fill="#dfc18a" />

          <ellipse cx="260" cy="237" rx="12" ry="17" fill="#795036" />

          <path
            d="M225 245 H340 L322 302 H243Z"
            fill="#b58348"
            stroke="#795536"
            strokeWidth="2"
          />

          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${232 + i * 3} ${255 + i * 11} H${333 - i * 3}`}
              stroke="#ebce96"
              strokeWidth="3"
            />
          ))}
        </g>

        <text
          x="210"
          y="35"
          fill="#f4dba7"
          textAnchor="middle"
          fontSize="13"
          letterSpacing="3"
        >
          ORIGIN &amp; PROVISION
        </text>
      </svg>

      <div className="hero-art-caption">
        <span lang="ar" dir="rtl">
          أصل وزاد
        </span>
        <p>Local roots. Informed choices.</p>
      </div>
    </div>
  );
}
