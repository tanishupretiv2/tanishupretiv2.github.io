// Canvas rendering of the exploded chip package.

function ChipScene() {
  const ref = useRef(), links = useRef();
  useEffect(() => {
    const c = ref.current,
      g = c.getContext('2d');
    const about = document.getElementById('about');
    let halo = null;
    let haloWidth, haloY, haloScale;
    let W,
      H,
      raf,
      mx = 0,
      my = 0,
      sm = 0;
    const B = (x, y, z, w, h, d, col, deco) => ({ x, y, z, w, h, d, col, deco });
    const R = (n) => Array.from({ length: n }, (_, i) => i);
    /* top-face artwork, as polylines in the face's own -1..1 space */
    const rect = (a, b, x, y) => [
      [a, b],
      [x, b],
      [x, y],
      [a, y],
      [a, b],
    ];
    const route = R(36).map((i) => {
      const s = i % 4,
        o = -0.62 + (i >> 2) * 0.155,
        p = [
          [0.96, o * 1.45],
          [0.8, o * 1.45],
          [0.66, o],
          [0.5, o],
        ];
      return p.map(([x, y]) => (s === 0 ? [x, y] : s === 1 ? [-x, y] : s === 2 ? [y, x] : [y, -x]));
    });
    const plan = [
      rect(-0.94, -0.94, 0.94, 0.94),
      rect(-0.8, -0.8, 0.8, 0.8),
      ...R(9).map((i) => {
        const v = -0.64 + i * 0.16;
        return [
          [-0.64, v],
          [0.64, v],
        ];
      }),
      ...R(9).map((i) => {
        const v = -0.64 + i * 0.16;
        return [
          [v, -0.64],
          [v, 0.64],
        ];
      }),
    ];
    const mesh = R(11).map((i) => {
      const v = -0.9 + i * 0.18;
      return [
        [-0.9, v],
        [-0.5, v * 0.7],
        [0.5, v * 0.7],
        [0.9, v],
      ];
    });
    const caps = R(7).flatMap((i) =>
      [-1, 1].flatMap((s) => [
        B((i - 3) * 0.55, 0.2, s * 2.55, 0.22, 0.12, 0.14, [150, 150, 158]),
        B(s * 2.55, 0.2, (i - 3) * 0.55, 0.14, 0.12, 0.22, [150, 150, 158]),
      ]),
    );
    const hbm = [-1.95, 1.95].flatMap((x) =>
      [-0.78, 0.78].flatMap((z) =>
        R(5).map((k) =>
          B(
            x,
            0.07 + k * 0.12,
            z,
            0.82,
            0.08,
            1.28,
            k ? [34, 34, 40] : [66, 70, 86],
            k === 4
              ? [
                  rect(-0.82, -0.88, 0.82, 0.88),
                  ...R(5).map((j) => [
                    [-0.6, -0.6 + j * 0.3],
                    [0.6, -0.6 + j * 0.3],
                  ]),
                ]
              : null,
          ),
        ),
      ),
    );
    const layers = [
      ['Package substrate', [B(0, 0, 0, 6, 0.24, 6, [17, 17, 20], route), ...caps]],
      ['Silicon interposer', [B(0, 0, 0, 5.3, 0.12, 4.1, [28, 28, 34], mesh)]],
      [
        'Compute die and HBM',
        [
          B(0, 0.12, 0, 2.5, 0.2, 2.9, [58, 62, 78], plan),
          ...hbm,
          ...R(30).map((i) => ({
            ...B(
              ((i % 5) - 2) * 0.38,
              0.26,
              (Math.floor(i / 5) - 2.5) * 0.38,
              0.3,
              0.08,
              0.3,
              [64, 70, 90],
            ),
            wave: (i % 5) + Math.floor(i / 5),
          })),
        ],
      ],
      [
        'Heat spreader',
        [
          B(
            0,
            0,
            0,
            4.9,
            0.26,
            3.8,
            [112, 114, 122],
            [rect(-0.92, -0.9, 0.92, 0.9), rect(-0.5, -0.5, 0.5, 0.5)],
          ),
        ],
      ],
    ];
    const F = [
      [
        [4, 5, 6, 7],
        [0, 1, 0],
      ],
      [
        [0, 1, 5, 4],
        [0, 0, -1],
      ],
      [
        [2, 3, 7, 6],
        [0, 0, 1],
      ],
      [
        [1, 2, 6, 5],
        [1, 0, 0],
      ],
      [
        [3, 0, 4, 7],
        [-1, 0, 0],
      ],
    ];
    const size = () => {
      const r = Math.min(devicePixelRatio, 2);
      W = innerWidth;
      H = innerHeight;
      c.width = W * r;
      c.height = H * r;
      g.setTransform(r, 0, 0, r, 0, 0);
      halo = null;
    };
    const move = (e) => {
      if (c.inert) return;
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    };
    const path = (pts) => {
      g.beginPath();
      pts.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    };
    const draw = (ms) => {
      const t = prefersReducedMotion ? 0 : ms / 1000;
      sm += (Math.min(1, scrollY / innerHeight) - sm) * (prefersReducedMotion ? 1 : 0.08);
      g.fillStyle = '#050506';
      g.fillRect(0, 0, W, H);
      // Both effects use the exact same section position. Read it only once per frame.
      const aboutTop = about.getBoundingClientRect().top;
      const ab = Math.max(0, Math.min(1, 1 - aboutTop / H));
      const low = H * 0.18 * ab,
        cy = low + H * (0.33 + 0.17 * sm),
        S = Math.min(W * 0.085, H * 0.054) * (1 + 0.3 * sm);
      if (!halo || haloWidth !== W || haloY !== cy || haloScale !== S) {
        halo = g.createRadialGradient(W / 2, cy, 0, W / 2, cy, S * 9);
        halo.addColorStop(0, 'rgba(170,190,230,.13)');
        halo.addColorStop(1, 'transparent');
        haloWidth = W;
        haloY = cy;
        haloScale = S;
      }
      g.fillStyle = halo;
      g.fillRect(0, 0, W, H);
      const yaw = 0.7 + Math.sin(t * 0.25) * 0.35 + mx * 0.6 + sm * 0.9,
        pitch = 0.62 + my * 0.2,
        gap = 1.6 + 0.1 * Math.sin(t * 0.6) - sm * 1.15;
      const cs = Math.cos(yaw),
        sn = Math.sin(yaw),
        cp = Math.cos(pitch),
        sp = Math.sin(pitch);
      const visibleFaces = [];
      for (const [indices, [nx, ny, nz]] of F) {
        const X = nx * cs - nz * sn;
        const Z = nx * sn + nz * cs;
        if (ny * sp + Z * cp > 0) {
          visibleFaces.push({
            indices,
            light: 0.6 + 0.75 * Math.max(0, ny * 0.7 - X * 0.55 + Z * 0.3),
          });
        }
      }
      const P = (x, y, z) => {
        const X = x * cs - z * sn,
          Z = x * sn + z * cs,
          Y = y * cp - Z * sp,
          D = y * sp + Z * cp,
          f = 22 / (22 - D);
        return [W / 2 + X * S * f, cy - Y * S * f, D];
      };
      const dim = (1 - 0.68 * sm) * (1 - 0.6 * ab);
      g.globalAlpha = dim;
      const ly = (n) => (n - 1.5) * gap + (n === 3 ? 0.7 * (1 - sm) : 0);
      const showLinks = W > 760 && sm < 0.5;
      if (links.current.hidden === showLinks) links.current.hidden = !showLinks;
      if (showLinks) links.current.style.opacity = (1 - sm * 2) * 0.9;
      layers.forEach(([, boxes], n) => {
        const hot = sceneState.lock === n,
          base = g.globalAlpha;
        if (n === 3) g.globalAlpha = base * 0.55;
        if (n) {
          g.setLineDash([2, 6]);
          g.strokeStyle = 'rgba(255,255,255,.22)';
          g.lineWidth = 1;
          [
            [-2, -1.6],
            [2, -1.6],
            [2, 1.6],
            [-2, 1.6],
          ].forEach(([x, z]) => {
            path([P(x, ly(n - 1), z), P(x, ly(n), z)]);
            g.stroke();
          });
          g.setLineDash([]);
        }
        boxes
          .map((b, i) => ({ b, d: i === 0 ? -1e9 : P(b.x, ly(n) + b.y, b.z)[2] }))
          .sort((a, z) => a.d - z.d)
          .forEach(({ b }) => {
            const v = [];
            for (const h of [-b.h / 2, b.h / 2])
              for (const [a, d] of [
                [-1, -1],
                [1, -1],
                [1, 1],
                [-1, 1],
              ])
                v.push(P(b.x + (a * b.w) / 2, ly(n) + b.y + h, b.z + (d * b.d) / 2));
            const f = b.wave === undefined ? 0 : Math.max(0, Math.sin(t * 2.4 - b.wave * 0.7)) ** 6;
            for (const { indices, light } of visibleFaces) {
              g.beginPath();
              g.moveTo(v[indices[0]][0], v[indices[0]][1]);
              for (let i = 1; i < indices.length; i++) {
                const point = v[indices[i]];
                g.lineTo(point[0], point[1]);
              }
              g.lineTo(v[indices[0]][0], v[indices[0]][1]);
              g.fillStyle = `rgb(${Math.min(255, b.col[0] * light + f * 120)},${Math.min(255, b.col[1] * light + f * 160)},${Math.min(255, b.col[2] * light + f * 190)})`;
              g.fill();
              g.strokeStyle = hot ? '#fff' : 'rgba(255,255,255,.2)';
              g.lineWidth = hot ? 1.4 : 0.7;
              g.stroke();
            }
            if (b.deco) {
              const Q = ([u, w]) =>
                P(b.x + (u * b.w) / 2, ly(n) + b.y + b.h / 2, b.z + (w * b.d) / 2);
              g.strokeStyle =
                n === 0
                  ? 'rgba(214,190,140,.45)'
                  : n === 3
                    ? 'rgba(255,255,255,.35)'
                    : 'rgba(190,210,255,.35)';
              g.lineWidth = 0.8;
              b.deco.forEach((l) => {
                path(l.map(Q));
                g.stroke();
              });
              if (n === 0 || n === 2)
                b.deco.forEach((l, i) => {
                  if (i % 3) return;
                  const u = (t * 0.35 + i * 0.19) % 1,
                    a = Q(l[0]),
                    z = Q(l[l.length - 1]);
                  g.fillStyle = '#e6efff';
                  g.fillRect(
                    a[0] + (z[0] - a[0]) * u - 1.2,
                    a[1] + (z[1] - a[1]) * u - 1.2,
                    2.4,
                    2.4,
                  );
                });
            }
          });
        g.globalAlpha = base;
        if (n === 3) {
          const at = (x, z) => P(x, ly(n) + 0.14, z),
            o = at(0, 0),
            u = at(0, -1),
            w = at(1, 0);
          g.save();
          g.globalAlpha = base;
          g.transform(u[0] - o[0], u[1] - o[1], w[0] - o[0], w[1] - o[1], o[0], o[1]);
          g.scale(0.01, 0.01);
          g.font = '700 72px Sora,sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillStyle = 'rgba(255,255,255,.45)';
          g.fillText('TU', 2, 3);
          g.fillStyle = '#17171b';
          g.fillText('TU', 0, 0);
          g.restore();
        }
        // Keep the native section links aligned with the animated leader lines.
        if (showLinks) {
          const e = P(2.4, ly(n), 0),
            x = Math.min(W - 112, W / 2 + S * 6),
            y = cy - (n - 1.5) * S * gap * 0.85 - (n === 3 ? S * 0.6 : 0);
          g.globalAlpha = (1 - sm * 2) * 0.9;
          g.strokeStyle = 'rgba(255,255,255,.3)';
          g.lineWidth = 1;
          path([e, [x - 24, y], [x, y]]);
          g.stroke();
          links.current.children[3 - n].style.transform = `translate(${x}px, ${y}px) translateY(-50%)`;
          g.globalAlpha = 1 - 0.68 * sm;
        }
      });
      g.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    size();
    addEventListener('resize', size);
    addEventListener('pointermove', move);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      removeEventListener('pointermove', move);
    };
  }, []);
  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full" />
      <nav ref={links} hidden aria-label="Chip layers" className="fixed inset-0 z-20 pointer-events-none">
        {['Home', 'Projects', 'Experience', 'About'].map((name) => (
          <a key={name} href={'#' + name.toLowerCase()}
            className="m absolute left-0 top-0 pointer-events-auto p-2 !text-zinc-300 hover:!text-sky-200 hover:underline">
            {name}
          </a>
        ))}
      </nav>
    </>
  );
}
