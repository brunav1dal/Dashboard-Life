export function ChickenIllustration({
  stage,
  miniature = false,
}: {
  stage: number;
  miniature?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={`chicken-art stage-${stage} ${miniature ? 'miniature' : ''}`}
      aria-hidden="true"
    >
      <ellipse
        className="pet-shadow"
        cx="90"
        cy="157"
        rx="41"
        ry="7"
        fill="#c6b782"
        opacity=".2"
      />
      <g className="pet-character">
        {stage < 2 ? (
          <g className="egg-body">
            <path
              d="M90 25C68 25 44 79 44 109c0 28 19 45 46 45s46-17 46-45c0-30-24-84-46-84Z"
              fill="#fff6df"
              stroke="#d9bc82"
              strokeWidth="3"
            />
            <path
              d="M68 48c-8 12-13 26-15 39"
              fill="none"
              stroke="#fffdf5"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <ellipse
              cx="66"
              cy="115"
              rx="8"
              ry="5"
              fill="#f5b8a6"
              opacity=".7"
            />
            <ellipse
              cx="114"
              cy="115"
              rx="8"
              ry="5"
              fill="#f5b8a6"
              opacity=".7"
            />
            <g className="pet-eyes">
              <ellipse cx="75" cy="102" rx="3.5" ry="5" fill="#584c40" />
              <ellipse cx="105" cy="102" rx="3.5" ry="5" fill="#584c40" />
            </g>
            <path
              d="M84 116q6 7 12 0"
              fill="none"
              stroke="#584c40"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {stage === 1 && (
              <>
                <path
                  d="m89 28-9 19 17 10-14 17 14 13"
                  fill="none"
                  stroke="#c8a366"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  className="shell-spark"
                  d="m32 59-8-6m118 18 10-5m-15-23 5-9"
                  stroke="#d4ac5a"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </>
            )}
          </g>
        ) : (
          <>
            {stage >= 3 && (
              <g
                className="pet-feet"
                stroke="#d5943e"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M75 140v12m0-1-9 5m9-5 6 5M107 140v12m0-1-6 5m6-5 9 5" />
              </g>
            )}
            {stage === 4 && (
              <g
                className="pet-tail"
                fill="#efe5cd"
                stroke="#cfbd98"
                strokeWidth="2.5"
              >
                <path d="M56 114C20 108 24 79 38 87c-6-25 15-23 20 0 9-15 19-5 11 13Z" />
              </g>
            )}
            <ellipse
              cx="91"
              cy={stage === 2 ? 105 : 110}
              rx={stage === 4 ? 45 : 37}
              ry={stage === 4 ? 38 : 34}
              fill={stage === 4 ? '#fff9e9' : '#ffe18b'}
              stroke={stage === 4 ? '#d8c49f' : '#e4b752'}
              strokeWidth="2.5"
            />
            {stage === 4 && (
              <g className="pet-comb" fill="#e5796b">
                <ellipse
                  cx="79"
                  cy="40"
                  rx="10"
                  ry="15"
                  transform="rotate(-20 79 40)"
                />
                <ellipse cx="94" cy="35" rx="10" ry="16" />
                <ellipse
                  cx="108"
                  cy="41"
                  rx="9"
                  ry="13"
                  transform="rotate(20 108 41)"
                />
              </g>
            )}
            <circle
              cx="91"
              cy={stage === 2 ? 78 : 73}
              r={stage === 4 ? 33 : 32}
              fill={stage === 4 ? '#fffbef' : '#ffe18b'}
              stroke={stage === 4 ? '#d8c49f' : '#e4b752'}
              strokeWidth="2.5"
            />
            {stage !== 4 && (
              <path
                className="pet-tuft"
                d="M88 44q-9-17-15-12m15 12q5-18 13-14"
                stroke="#e4b752"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            )}
            <g className="pet-eyes">
              <ellipse
                cx="79"
                cy={stage === 2 ? 76 : 70}
                rx="3.6"
                ry="5"
                fill="#584c40"
              />
              <ellipse
                cx="103"
                cy={stage === 2 ? 76 : 70}
                rx="3.6"
                ry="5"
                fill="#584c40"
              />
            </g>
            <ellipse
              cx="68"
              cy={stage === 2 ? 88 : 82}
              rx="7"
              ry="4"
              fill="#f1ad91"
            />
            <ellipse
              cx="114"
              cy={stage === 2 ? 88 : 82}
              rx="7"
              ry="4"
              fill="#f1ad91"
            />
            {stage === 4 && (
              <ellipse cx="91" cy="100" rx="7" ry="11" fill="#e5796b" />
            )}
            <path
              d={stage === 2 ? 'm83 87 8 9 8-9-8-4Z' : 'm83 81 8 10 8-10-8-4Z'}
              fill="#e9a044"
            />
            <path
              className="pet-wing"
              d="M112 107q19 7 7 23-14 6-18-7"
              fill={stage === 4 ? '#f1e7d1' : '#f5cc65'}
              stroke={stage === 4 ? '#d8c49f' : '#e4b752'}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {stage === 2 && (
              <>
                <path
                  d="m47 112 13 10 12-12 16 14 16-13 14 11 15-10v11c0 20-18 32-43 32s-43-12-43-32Z"
                  fill="#fff6df"
                  stroke="#d9bc82"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  className="shell-cap"
                  d="m62 35 7-13q22-17 44 2l7 13-16-5-12 8-14-9Z"
                  fill="#fff6df"
                  stroke="#d9bc82"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </>
            )}
          </>
        )}
      </g>
      {stage === 4 && (
        <g className="pet-confetti" strokeWidth="3" strokeLinecap="round">
          <path d="m31 42 4 6m107-16-3 7m9 69 6 3" stroke="#e69b89" />
          <path d="m46 23 2 6m104 44 6-2m-126 60 5-3" stroke="#d5b34c" />
        </g>
      )}
    </svg>
  );
}
