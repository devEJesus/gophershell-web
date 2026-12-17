import { detectOs } from './os-rules.js';

document.documentElement.dataset.os = detectOs(navigator.userAgent);
