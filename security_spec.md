# Menk's Burger Firestore Security Specification

## 1. Data Invariants
1. **Menu Integrity**: Only a verified admin (`email_verified == true` and bootstrapped owner email or `/admins/{uid}` document) may create, edit, or delete `/products/{productId}` and `/settings/store`.
2. **PII Isolation**: `/orders/{orderId}` stores customer PII (`customerName`, `customerPhone`, `customerEmail`, `address`). Unauthenticated visitors and non-admin signed-in users can NEVER `get` or `list` `/orders`.
3. **Order Payment Integrity**: Newly created orders MUST have `paymentStatus == 'pendente'`, `paidAt == null`, `createdAt == request.time`, `updatedAt == request.time`, bounded `items` (1..50), and positive `total`. Only verified admins can transition `paymentStatus` to `'pago'` or reopen it.
4. **Table Occupancy Atomicity**: `/tables/{tableId}` stores zero PII. Guests can only mark a free table as occupied atomically alongside creating the referenced order (`existsAfter(/databases/$(database)/documents/orders/$(incoming().activeOrderId))`). Guests can NEVER release (`occupied: true -> false`) an occupied table; only verified admins can release tables.
5. **Privilege Escalation Prevention**: `/admins/{uid}` is never writable from client SDKs.

## 2. The Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Non-admin product creation**: Unauthenticated or non-admin user tries to create `/products/hack-1`.
2. **Shadow field on product update**: Admin tries to update `/products/mb-1` with an extra ghost field `{ isFeatured: true }`.
3. **Unverified admin email spoof**: Signed-in user with `email: 'ninobarreto@gmail.com'` and `email_verified: false` tries to read `/orders`.
4. **PII blanket read**: Unauthenticated visitor tries `get` or `list` on `/orders`.
5. **Authenticated non-admin PII read**: Non-admin Google user tries `get` or `list` on `/orders`.
6. **Pre-paid order spoofing**: Guest tries to create `/orders/ord-1` with `paymentStatus: 'pago'` and `paidAt: '2026-01-01'`.
7. **Client timestamp spoofing**: Guest tries to create `/orders/ord-2` with a forged past `createdAt` instead of `request.time`.
8. **Empty or oversized order items array**: Guest tries to create `/orders/ord-3` with `items: []` or invalid `items[0]`.
9. **Unauthorized table unlock**: Guest tries to update `/tables/01` from `occupied: true` to `occupied: false`.
10. **Orphaned table lock**: Guest tries to set `/tables/02` to `occupied: true` without creating a matching `/orders/{activeOrderId}` in the same batch.
11. **ID poisoning**: Guest tries to create an order with an invalid ID containing slashes or >128 characters.
12. **Self-assigned admin escalation**: Authenticated user tries to write `/admins/{theirUid}` with `{ role: 'admin' }`.
