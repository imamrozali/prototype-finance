/**
 * @openapi
 * /accounts/tree:
 *   get:
 *     summary: Get accounts in tree structure
 *     description: Get accounts organized in a hierarchical tree structure with proper indentation
 *     tags: [Accounts]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by account code or name
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [ASSET, LIABILITY, EQUITY, REVENUE, EXPENSE]
 *         description: Filter by account type
 *       - in: query
 *         name: isSystem
 *         schema:
 *           type: boolean
 *         description: Filter by system account status
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *     responses:
 *       200:
 *         description: Account tree retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AccountTreeResponse'
 */
export {};
