/**
 * Security Rules Specification & Verification Matrix for Menk's Burger.
 *
 * Documents the 12 adversarial payloads from security_spec.md that must
 * return PERMISSION_DENIED under firestore.rules.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Non-admin product creation',
    operation: 'create',
    path: '/products/hack-1',
    auth: { uid: 'guest-1', email: 'guest@example.com', email_verified: true },
    payload: {
      id: 'hack-1',
      name: 'Free Burger',
      category: 'Classica',
      badge: '',
      description: 'Injected',
      image: '/assets/menks/logo.jpg',
      price: 0.01,
      sortOrder: 0,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Shadow field on product update',
    operation: 'update',
    path: '/products/mb-1',
    auth: { uid: 'owner-1', email: 'ninobarreto@gmail.com', email_verified: true },
    payload: { isFeatured: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified admin email spoof',
    operation: 'list',
    path: '/orders',
    auth: { uid: 'spoof-1', email: 'ninobarreto@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Unauthenticated PII order read',
    operation: 'list',
    path: '/orders',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Non-admin authenticated PII order get',
    operation: 'get',
    path: '/orders/MNK-123456',
    auth: { uid: 'user-2', email: 'customer@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Pre-paid order spoofing',
    operation: 'create',
    path: '/orders/MNK-SPOOF-1',
    auth: null,
    payload: { paymentStatus: 'pago', paidAt: '2026-12-09T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client timestamp spoofing on order create',
    operation: 'create',
    path: '/orders/MNK-SPOOF-2',
    auth: null,
    payload: { createdAt: '1999-01-01T00:00:00Z', paymentStatus: 'pendente' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Empty items array on order create',
    operation: 'create',
    path: '/orders/MNK-SPOOF-3',
    auth: null,
    payload: { items: [], total: 10 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Guest attempting to unlock occupied table',
    operation: 'update',
    path: '/tables/01',
    auth: null,
    payload: { occupied: false, activeOrderId: '' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Orphaned table lock without matching order',
    operation: 'create',
    path: '/tables/02',
    auth: null,
    payload: { tableNumber: '02', occupied: true, activeOrderId: 'NON_EXISTENT' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'ID poisoning with oversized invalid ID',
    operation: 'create',
    path: `/orders/${'A'.repeat(200)}`,
    auth: null,
    payload: { id: 'A'.repeat(200) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-assigned admin escalation',
    operation: 'create',
    path: '/admins/attacker-uid',
    auth: { uid: 'attacker-uid', email: 'attacker@example.com', email_verified: true },
    payload: { role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
];
