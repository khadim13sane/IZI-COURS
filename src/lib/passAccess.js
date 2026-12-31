/**
 * Contrôle d'accès central Gratuit vs Pass Daradji.
 * - Gratuit : lecture des cours complets, fiches mémo, 1 quiz rapide par chapitre.
 * - Pass Daradji : Assistant IA Daraji, corrigés détaillés de tous les TD, zéro pub.
 * - Mode Admin : accès total sans restriction.
 */
import { isAdminMode, isAdminBypassActive } from '../views/adminView.js';
import { isCloudPassActive } from './cloud.js';

export { isAdminBypassActive };

export function hasActivePass() {
  return Boolean(isAdminMode() || isCloudPassActive());
}
