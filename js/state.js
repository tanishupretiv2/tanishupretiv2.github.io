// Shared motion preference and scene state.

const { useState, useEffect, useRef } = React;

const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const sceneState = { t: 0, lock: null };
