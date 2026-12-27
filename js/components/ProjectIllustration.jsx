// Project illustrations, in the same order as the project data.

const projectArtwork = (() => {
  const c = '#a9c8f5',
    v = '#8e8e99',
    p = '#f4f4f5',
    R = (n) => Array.from({ length: n }, (_, k) => k);
  const T = (x, y, t, f = '#e8eef2', z = 13) => (
    <text
      x={x}
      y={y}
      fill={f}
      fontSize={z}
      textAnchor="middle"
      fontFamily="JetBrains Mono,monospace"
    >
      {t}
    </text>
  );
  const L = (d, s = c, w = 2, f = 'none') => (
    <path d={d} stroke={s} strokeWidth={w} fill={f} strokeLinejoin="round" strokeLinecap="round" />
  );
  const Q = (x, y, w, h, f, o = 1, k) => (
    <rect key={k} x={x} y={y} width={w} height={h} rx="3" fill={f} opacity={o} />
  );
  const O = (x, y, r, f, s, k) => (
    <circle key={k} cx={x} cy={y} r={r} fill={f} stroke={s} strokeWidth="2" />
  );
  const bars = (a, b, h1, h2, u) => (
    <>
      {Q(70, 130 - h1, 60, h1, v, 0.7)}
      {Q(190, 130 - h2, 60, h2, c)}
      {T(100, 122 - h1, a + u)}
      {T(220, 122 - h2, b + u)}
      {T(100, 145, 'before')}
      {T(220, 145, 'after')}
    </>
  );
  return [
    null, // RootOut uses its project thumbnail.
    <>
      {R(9).map((k) =>
        Q(
          20 + k * 20,
          120 - [20, 28, 42, 60, 78, 66, 50, 34, 26][k],
          14,
          [20, 28, 42, 60, 78, 66, 50, 34, 26][k],
          k > 2 && k < 7 ? c : v,
          0.85,
          k,
        ),
      )}
      {O(260, 70, 36, 'none', '#334')}
      <circle
        cx="260"
        cy="70"
        r="36"
        fill="none"
        stroke={c}
        strokeWidth="7"
        strokeDasharray="224 227"
        transform="rotate(-90 260 70)"
      />
      {T(260, 75, '99.2%')}
      {T(160, 142, '11.88–37.89 FPS · 15.17 s start')}
    </>,
    <>
      <g transform="rotate(-18 110 75)">
        {Q(60, 45, 100, 60, '#1c1c22')}
        {L('M60 45h100v60h-100z')}
        {O(78, 75, 8, p)}
        {O(142, 75, 8, v)}
      </g>
      {L('M45 30q65-30 130 0', v)}
      {R(25).map((k) =>
        (k * 7) % 3 ? Q(220 + (k % 5) * 14, 40 + Math.floor(k / 5) * 14, 12, 12, c, 0.9, k) : null,
      )}
      {T(160, 142, 'tilt to steer · QR pair')}
    </>,
    bars('18.4', '68.4', 21, 80, '%'),
    <>
      {['M20 100q40-70 80-30', 'M120 60q35 70 80 10', 'M220 110q30-10 40-50t40-20'].map((d, k) => (
        <g key={k}>{L(d, [c, v, p][k], 3)}</g>
      ))}
      {T(60, 135, 'f(age)')}
      {T(160, 135, 'f(income)')}
      {T(265, 135, 'f(hours)')}
    </>,
    <>
      {L('M15 90h60l10-45 12 80 10-35h50l8-60 14 100 10-40h115')}
      {L('M157 25l8 14h-16z', p, 2, p)}
      {T(160, 145, 'psutil process watch')}
    </>,
    <>
      {[0, 1, 2].map((k) => (
        <g key={k}>
          {Q(20 + k * 98, 15, 86, 118, '#1c1c22')}
          {R(3 - (k % 2)).map((n) => Q(28 + k * 98, 28 + n * 32, 70, 24, [c, v, p][k], 0.75, n))}
        </g>
      ))}
      {T(160, 147, 'live board')}
    </>,
    <>
      {R(16).map((k) =>
        Q(
          98 + (k % 4) * 32,
          8 + Math.floor(k / 4) * 32,
          29,
          29,
          [5, 7, 11, 12].includes(k) ? '#0b0b0e' : '#34343e',
          1,
          k,
        ),
      )}
      {L('M112 22h32v64h32v32h16', c, 4)}
      {O(112, 22, 7, p)}
      {O(208, 118, 7, c)}
      {T(160, 147, 'FrozenLake')}
    </>,
    bars('91.30', '92.60', 74, 82, '%'),
    <>
      {L('M80 120a80 80 0 0 1 160 0', '#334', 16)}
      {L('M80 120a80 80 0 0 1 129-63', c, 16)}
      {T(160, 115, '71.25%', '#fff', 24)}
      {T(160, 142, 'SST-2 sentiment')}
    </>,
    <>
      {R(24).map((k) =>
        Q(
          56 + (k % 6) * 36,
          10 + Math.floor(k / 6) * 32,
          26,
          24,
          [2, 9, 10, 15, 21].includes(k) ? c : '#2a2a32',
          1,
          k,
        ),
      )}
      {L('M82 22h46v32h62v32h26', p, 3)}
      {T(160, 147, 'place and route')}
    </>,
    <>
      {L(
        'M160 45c-60-30-75 75-20 90 10 3 14-5 20-5s10 8 20 5c55-15 40-120-20-90z',
        p,
        3,
        '#26262e',
      )}
      {L('M160 45q0-22 18-30')}
      {L('M85 20h-20v20M235 20h20v20M85 135h-20v-20M235 135h20v-20')}
      {T(285, 80, '92%')}
    </>,
    <>
      {Q(90, 10, 140, 120, '#202027')}
      {R(30).map((k) => O(102 + ((k * 47) % 118), 20 + ((k * 29) % 100), 4, '#8a5a90', 'none', k))}
      {O(180, 60, 34, 'rgba(255,255,255,.2)', 'none')}
      {O(180, 60, 18, 'rgba(214,230,255,.7)', 'none')}
      {T(160, 147, 'Grad-CAM')}
    </>,
    <>
      {R(13).map((k) => {
        const y = 100 - k * 5 - (k % 3) * 14;
        return (
          <g key={k}>
            {L(`M${30 + k * 22} ${y - 14}v52`, k % 3 ? c : p, 1)}
            {Q(24 + k * 22, y, 12, 24, k % 3 ? c : p, 1)}
          </g>
        );
      })}
      {T(160, 147, 'XGBoost · 10k+ records')}
    </>,
    <>
      {R(26).map((k) => O(30 + ((k * 61) % 260), 15 + ((k * 37) % 110), 4, v, 'none', k))}
      {[
        [120, 50],
        [190, 45],
        [185, 100],
      ].map(([x, y], k) => (
        <g key={k}>
          {L(`M160 70L${x} ${y}`)}
          {O(x, y, 6, c)}
        </g>
      ))}
      {O(160, 70, 9, p)}
      {T(160, 147, 'nearest embeddings')}
    </>,
    <>
      {L('M60 25v70a18 18 0 1 0 20 0V25a10 10 0 0 0-20 0z', c, 3)}
      {L('M70 105V55', p, 8)}
      {L('M115 80h60', v, 3)}
      {L('M200 100a22 22 0 0 1 5-43 32 32 0 0 1 60 5 20 20 0 0 1-5 38z', c, 3)}
      {T(160, 142, 'MQTT to AWS EC2')}
    </>,
    <>
      {Q(30, 15, 260, 110, '#16161b')}
      {L('M45 75h60V35h22v40h55v40h22V75h60', '#d6be8c', 10)}
      {[45, 265].map((x) => O(x, 75, 9, '#d6be8c', '#fff', x))}
      {T(160, 145, 'fabricated line')}
    </>,
    <>
      {L('M100 10h120v120H100zM140 10v120M180 10v120M100 50h120M100 90h120')}
      {[
        ['5', 120, 35],
        ['3', 160, 75],
        ['7', 200, 115],
        ['9', 200, 35],
      ].map(([n, x, y]) => (
        <g key={n}>{T(x, y, n, '#fff', 20)}</g>
      ))}
      {L('M75 70h170', p, 3)}
      {T(160, 147, 'OCR solve')}
    </>,
    <>
      {Q(20, 20, 120, 100, '#1c1c22')}
      {R(5).map((k) => Q(30, 32 + k * 17, 100, 9, v, 0.6, k))}
      {L('M152 70h30m-10-9 10 9-10 9', p, 3)}
      {R(12).map((k) =>
        Q(196 + (k % 3) * 36, 30 + Math.floor(k / 3) * 22, 32, 18, c, k < 3 ? 1 : 0.4, k),
      )}
      {T(160, 143, 'course table export')}
    </>,
    <>
      {L('M60 40h40q30 0 30 25t-30 25H60zM190 70h25q20 0 45 25-25 25-45 25h-25q14-25 0-50z', c, 3)}
      {L('M20 55h40M20 75h40M130 65h20v20h38M20 110h155', v)}
      {T(245, 30, '130 nm')}
      {T(70, 145, 'full adder')}
    </>,
    <>
      {[
        [60, 90, p],
        [140, 55, c],
        [220, 95, v],
      ].map(([x, y, f]) => (
        <g key={x}>
          {Q(x, y, 60, 34, f)}
          {Q(x + 8, y - 9, 16, 10, f)}
          {Q(x + 36, y - 9, 16, 10, f)}
        </g>
      ))}
      {L('M40 25L290 80', '#fff')}
      {T(160, 147, 'piece classifier')}
    </>,
    <>
      {O(160, 70, 56, 'none', v)}
      {O(160, 70, 22, '#2a2a32', c)}
      {R(6).map((k) => (
        <g key={k} transform={`rotate(${k * 60} 160 70)`}>
          {Q(150, 18, 20, 24, k % 2 ? c : p)}
        </g>
      ))}
      {T(160, 147, 'brushless, both directions')}
    </>,
    <>
      {Q(45, 50, 70, 45, '#1c1c22')}
      {O(65, 72, 12, 'none', c)}
      {O(95, 72, 12, 'none', c)}
      {[0, 1, 2].map((k) => (
        <g key={k}>{L(`M${135 + k * 30} ${50 - k * 8}q22 ${22 + k * 8} 0 ${44 + k * 16}`)}</g>
      ))}
      {Q(245, 30, 18, 90, p, 0.8)}
      {T(160, 145, 'UART + Bluetooth alarm')}
    </>,
    <>
      {L('M110 140L145 10M230 140L180 10', '#fff', 3)}
      {L('M168 135V20', c, 2)}
      {Q(140, 80, 56, 40, p)}
      {O(140, 90, 8, '#111', c)}
      {O(196, 90, 8, '#111', c)}
      {O(168, 95, 7, c)}
      {T(60, 40, 'Keras')}
      {T(268, 40, 'Pi')}
    </>,
  ];
})();

const ProjectIllustration = React.memo(function ProjectIllustration({ i, priority }) {
  const project = PROJECTS[i];
  if (project.thumbnailZoom) {
    return (
      <div className="aspect-[2/1] overflow-hidden rounded-lg">
        <img src={project.thumbnail} alt={project.name} draggable={false} decoding="async" fetchpriority={priority} loading={priority ? 'eager' : 'lazy'}
          className="w-full h-full object-cover" style={{ transform: 'scale(' + project.thumbnailZoom + ')' }} />
      </div>
    );
  }
  if (project.thumbnail) {
    const thumbnail = (
      <img
        src={project.thumbnail}
        fetchpriority={priority}
        loading={priority ? 'eager' : 'lazy'}
        style={project.containThumbnail || project.thumbnailFocus ? {
          aspectRatio: '2 / 1',
          objectFit: project.containThumbnail ? 'contain' : 'cover',
          objectPosition: project.thumbnailFocus,
          backgroundColor: project.thumbnailBackground || 'black',
        } : undefined}
        alt={project.name}
        width={1280}
        height={620}
        decoding="async"
        draggable={false}
        className="block w-full h-auto rounded-lg"
      />
    );
    if (!project.thumbnailBadge) return thumbnail;
    return (
      <span className="relative block">
        {thumbnail}
        <span className="m absolute bottom-2 right-2 rounded-full border border-white/15 bg-[#0c0c0f]/90 px-2 py-1 text-xs text-sky-200">
          {project.thumbnailBadge}
        </span>
      </span>
    );
  }
  return (
    <svg
      viewBox="0 0 320 155"
      className="w-full rounded-lg"
      style={{ background: 'linear-gradient(160deg,#141418,#08080a)' }}
      role="img"
      aria-label={'Illustration for ' + PROJECTS[i].name}
    >
      {projectArtwork[i]}
    </svg>
  );
});
