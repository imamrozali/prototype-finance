/**
 * @openapi
 * /accounts/parents:
 *   get:
 *     summary: Get parent accounts
 *     description: Get all accounts that can serve as parents (typically level 0 accounts for dropdown selection)
 *     tags: [Accounts]
 *     responses:
 *       200:
 *         description: Parent accounts retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Account'
 */
export {};
