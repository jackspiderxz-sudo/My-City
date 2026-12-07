import React from 'react';

interface AnimatedHashGridProps {
  children: React.ReactNode;
  rows?: number;
  scrollable?: boolean;
  embedded?: boolean;
}

export const AnimatedHashGrid: React.FC<AnimatedHashGridProps> = ({
  children,
  rows = 3,
  scrollable = false,
  embedded = false,
}) => {
  const horizontalLines = Array.from({length: Math.max(0, rows - 1)}, (_, i) => {
    const pct = ((i + 1) / rows) * 100;
    return {index: i, pct};
  });

  if (scrollable || embedded) {
    const stage = (
      <div
        className="hash-grid-stage relative w-full max-w-2xl mx-auto overflow-hidden rounded-2xl"
        style={{minHeight: `${rows * 116}px`}}
      >
          {/* Animated "#" Hash Grid Lines across all 8 rows & 3 columns */}
          <div
            className="absolute inset-0 pointer-events-none z-0"
            aria-hidden="true"
          >
            {horizontalLines.map(({index, pct}) => (
              <div
                key={`h-${index}`}
                className="hash-line-h absolute left-2 right-2 h-[1.5px] overflow-hidden"
                style={{top: `${pct}%`}}
              >
                <div
                  className={index % 2 === 0 ? 'hash-comet-h' : 'hash-comet-h-rev'}
                  style={{animationDelay: `${(index * 0.55).toFixed(2)}s`}}
                />
              </div>
            ))}

            {/* 2 Vertical Hash Lines */}
            <div className="hash-line-v absolute top-2 bottom-2 left-[33.3333%] w-[1.5px] overflow-hidden">
              <div className="hash-comet-v" />
            </div>
            <div className="hash-line-v absolute top-2 bottom-2 left-[66.6667%] w-[1.5px] overflow-hidden">
              <div className="hash-comet-v-rev" />
            </div>

            {/* Golden Intersection Sparks */}
            {horizontalLines.map(({index, pct}) => (
              <React.Fragment key={`nodes-${index}`}>
                <span
                  className="hash-node-spark"
                  style={{
                    left: '33.3333%',
                    top: `${pct}%`,
                    animationDelay: `${(index * 0.4).toFixed(2)}s`,
                  }}
                />
                <span
                  className="hash-node-spark"
                  style={{
                    left: '66.6667%',
                    top: `${pct}%`,
                    animationDelay: `${(index * 0.4 + 0.8).toFixed(2)}s`,
                  }}
                />
              </React.Fragment>
            ))}
          </div>

          {/* Scrollable 3-Column Portal Cells */}
          <div
            className="relative z-10 grid grid-cols-3 w-full"
            style={{
              gridTemplateRows: `repeat(${rows}, minmax(116px, 1fr))`,
            }}
          >
            {children}
          </div>
      </div>
    );

    if (embedded) return stage;

    return (
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar w-full px-0.5 sm:px-2">
        {stage}
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex items-center justify-center w-full px-0.5 sm:px-2">
      <div className="hash-grid-stage relative w-full max-w-2xl h-full max-h-[378px] sm:max-h-[430px] overflow-hidden rounded-2xl">
        {/* Fixed 3x3 Animated "#" Hash Grid Divider Lines & Running Golden Comets */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          aria-hidden="true"
        >
          <div className="hash-line-h absolute left-2 right-2 top-[33.3333%] h-[1.5px] overflow-hidden">
            <div className="hash-comet-h" />
          </div>

          <div className="hash-line-h absolute left-2 right-2 top-[66.6667%] h-[1.5px] overflow-hidden">
            <div className="hash-comet-h-rev" />
          </div>

          <div className="hash-line-v absolute top-2 bottom-2 left-[33.3333%] w-[1.5px] overflow-hidden">
            <div className="hash-comet-v" />
          </div>

          <div className="hash-line-v absolute top-2 bottom-2 left-[66.6667%] w-[1.5px] overflow-hidden">
            <div className="hash-comet-v-rev" />
          </div>

          <span
            className="hash-node-spark"
            style={{left: '33.3333%', top: '33.3333%', animationDelay: '0s'}}
          />
          <span
            className="hash-node-spark"
            style={{left: '66.6667%', top: '33.3333%', animationDelay: '0.8s'}}
          />
          <span
            className="hash-node-spark"
            style={{left: '33.3333%', top: '66.6667%', animationDelay: '1.6s'}}
          />
          <span
            className="hash-node-spark"
            style={{left: '66.6667%', top: '66.6667%', animationDelay: '2.4s'}}
          />
        </div>

        {/* Fixed 3x3 Clean Vibrant App-Icon Cells */}
        <div className="relative z-10 grid grid-cols-3 grid-rows-3 w-full h-full">
          {children}
        </div>
      </div>
    </div>
  );
};
