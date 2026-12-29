// Paiements : libellés, filtres, commission 5 % et export CSV.
import { describe, expect, it } from 'vitest';
import {
  COMMISSION_RATE,
  csvCell,
  paymentLabelOf,
  paymentsWhere,
  revenueFrom,
  toCsv,
} from './payments';

const NOW = new Date('2026-12-29T12:00:00Z');

describe('paymentLabelOf', () => {
  it('traduit le statut de la souscription', () => {
    expect(paymentLabelOf({ status: 'ACTIVE', externalRef: 'x' })).toBe('Payé');
    expect(paymentLabelOf({ status: 'EXPIRED', externalRef: 'x' })).toBe('Payé');
    expect(paymentLabelOf({ status: 'PENDING', externalRef: null })).toBe('En attente');
    expect(paymentLabelOf({ status: 'FAILED', externalRef: null })).toBe('Échoué');
    expect(paymentLabelOf({ status: 'CANCELED', externalRef: 'x' })).toBe('Annulé ou remboursé');
  });
  it('une activation manuelle (sans référence prestataire) n’est pas un paiement', () => {
    expect(paymentLabelOf({ status: 'ACTIVE', externalRef: null })).toBe('Activé à la main');
  });
});

describe('paymentsWhere', () => {
  it('sans paramètre : aucun filtre', () => {
    expect(paymentsWhere(new URLSearchParams(), NOW)).toEqual({});
  });
  it('filtre formule, statut et période', () => {
    const w = paymentsWhere(new URLSearchParams('plan=MONTHLY&status=FAILED&days=30'), NOW);
    expect(w).toEqual({
      plan: 'MONTHLY',
      status: 'FAILED',
      createdAt: { gte: new Date(NOW.getTime() - 30 * 86_400_000) },
    });
  });
  it('« paid » = payé chez le prestataire (ACTIVE/EXPIRED avec référence)', () => {
    expect(paymentsWhere(new URLSearchParams('status=PAID'), NOW)).toEqual({
      status: { in: ['ACTIVE', 'EXPIRED'] },
      externalRef: { not: null },
    });
  });
  it('ignore les valeurs inconnues', () => {
    expect(paymentsWhere(new URLSearchParams('plan=GOLD&status=X&days=5'), NOW)).toEqual({});
  });
});

describe('revenueFrom', () => {
  it('commission 5 % sur le brut, net = brut - commission', () => {
    expect(COMMISSION_RATE).toBe(0.05);
    expect(revenueFrom(22_000)).toEqual({ gross: 22_000, commission: 1_100, net: 20_900 });
    expect(revenueFrom(0)).toEqual({ gross: 0, commission: 0, net: 0 });
  });
  it('arrondit la commission à l’entier de FCFA', () => {
    expect(revenueFrom(2_010)).toEqual({ gross: 2_010, commission: 101, net: 1_909 });
  });
});

describe('CSV', () => {
  it('échappe guillemets, virgules et retours à la ligne', () => {
    expect(csvCell('a,b')).toBe('"a,b"');
    expect(csvCell('dit "oui"')).toBe('"dit ""oui"""');
    expect(csvCell('ligne\nsuite')).toBe('"ligne\nsuite"');
  });
  it('neutralise les formules de tableur', () => {
    expect(csvCell('=HYPERLINK("x")')).toBe('"\'=HYPERLINK(""x"")"');
    expect(csvCell('+33')).toBe("'+33");
    expect(csvCell('-1')).toBe("'-1");
    expect(csvCell('@a')).toBe("'@a");
  });
  it('produit un en-tête et une ligne par paiement', () => {
    const csv = toCsv([
      {
        date: '2026-12-01',
        eleve: 'a@b.sn',
        formule: 'MONTHLY',
        montant: 2000,
        fournisseur: 'moneriz',
        statut: 'Payé',
      },
    ]);
    expect(csv).toBe(
      '\uFEFFdate,eleve,formule,montant_fcfa,fournisseur,statut\r\n2026-12-01,a@b.sn,MONTHLY,2000,moneriz,Payé\r\n',
    );
  });
});
