/**
 * Registre modulaire des Annales officielles (BFEM 3ème & BAC Terminale · Sénégal) : SOURCES.
 * - src/data/annales/bfem/index.js : BFEM 3ème (Maths, PC, SVT, Français, Histoire-Géo, Anglais)
 * - src/data/annales/bac/index.js  : BAC Terminale (Séries S1, S2, L1, L2, G)
 * Ce fichier contient les corrigés : l'app ne l'importe pas (voir annales.source.js et
 * scripts/split-annales-corriges.mjs). Les aides pures sont dans helpers.js.
 */
import { BFEM_STRUCTURED_PAPERS } from './bfem/index.js';
import { BAC_STRUCTURED_PAPERS } from './bac/index.js';

export * from './helpers.js';

export const MODULAR_ANNALES = [...BFEM_STRUCTURED_PAPERS, ...BAC_STRUCTURED_PAPERS];
