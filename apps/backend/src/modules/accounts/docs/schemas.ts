/**
 * @openapi
 * tags:
 *   name: Accounts
 *   description: Chart of accounts management endpoints
 * 
 * components:
 *   schemas:
 *     Account:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: Unique identifier
 *           example: 1
 *         code:
 *           type: string
 *           description: Account code
 *           example: "1000"
 *         name:
 *           type: string
 *           description: Account name
 *           example: "Cash"
 *         type:
 *           type: string
 *           enum: [ASSET, LIABILITY, EQUITY, REVENUE, EXPENSE]
 *           description: Account type
 *           example: "ASSET"
 *         parentId:
 *           type: integer
 *           nullable: true
 *           description: Parent account ID
 *           example: null
 *         level:
 *           type: integer
 *           description: Account hierarchy level
 *           example: 0
 *         isSystem:
 *           type: boolean
 *           description: Whether account is a system account
 *           example: false
 *         isControl:
 *           type: boolean
 *           description: Whether account is a control account
 *           example: false
 *         isActive:
 *           type: boolean
 *           description: Whether account is active
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp
 *           example: "2024-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 *           example: "2024-01-01T00:00:00.000Z"
 *       required: [id, code, name, type, level, isSystem, isControl, isActive, createdAt, updatedAt]
 *     
 *     CreateAccountRequest:
 *       type: object
 *       properties:
 *         code:
 *           type: string
 *           minLength: 1
 *           maxLength: 20
 *           description: Account code
 *           example: "1000"
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 255
 *           description: Account name
 *           example: "Cash"
 *         type:
 *           type: string
 *           enum: [ASSET, LIABILITY, EQUITY, REVENUE, EXPENSE]
 *           description: Account type
 *           example: "ASSET"
 *         parentId:
 *           type: integer
 *           nullable: true
 *           description: Parent account ID
 *           example: null
 *         level:
 *           type: integer
 *           default: 0
 *           description: Account hierarchy level
 *           example: 0
 *         isSystem:
 *           type: boolean
 *           default: false
 *           description: Whether account is a system account
 *           example: false
 *         isControl:
 *           type: boolean
 *           default: false
 *           description: Whether account is a control account
 *           example: false
 *         isActive:
 *           type: boolean
 *           default: true
 *           description: Whether account is active
 *           example: true
 *         balance:
 *           type: number
 *           default: 0
 *           description: Initial balance
 *           example: 0
 *       required: [code, name, type]
 *     
 *     UpdateAccountRequest:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           maxLength: 255
 *           description: Account name
 *           example: "Cash Account"
 *         parentId:
 *           type: integer
 *           nullable: true
 *           description: Parent account ID
 *           example: null
 *         isControl:
 *           type: boolean
 *           description: Whether account is a control account
 *           example: false
 *         isActive:
 *           type: boolean
 *           description: Whether account is active
 *           example: true
 *         level:
 *           type: integer
 *           description: Account hierarchy level
 *           example: 1
 *     
 *     AccountListResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         data:
 *           type: object
 *           properties:
 *             data:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Account'
 *             pagination:
 *               type: object
 *               properties:
 *                 page:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 total:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *     
 *     AccountTreeResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         data:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *               code:
 *                 type: string
 *               name:
 *                 type: string
 *               type:
 *                 type: string
 *               level:
 *                 type: integer
 *               children:
 *                 type: array
 *                 items:
 *                   type: object
 *     
 *     AccountResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         data:
 *           $ref: '#/components/schemas/Account'
 *
 *     AccountWithBalance:
 *       allOf:
 *         - $ref: '#/components/schemas/Account'
 *         - type: object
 *           properties:
 *             balance:
 *               type: object
 *               properties:
 *                 currentBalance:
 *                   type: number
 *                   description: Total current balance
 *                   example: 5000.00
 *                 balanceCount:
 *                   type: integer
 *                   description: Number of balance entries
 *                   example: 3
 *
 *     AccountDetail:
 *       allOf:
 *         - $ref: '#/components/schemas/Account'
 *         - type: object
 *           properties:
 *             balance:
 *               type: object
 *               properties:
 *                 currentBalance:
 *                   type: number
 *                   description: Total current balance
 *                   example: 5000.00
 *                 balanceCount:
 *                   type: integer
 *                   description: Number of balance entries
 *                   example: 3
 *                 history:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       balanceDate:
 *                         type: string
 *                         format: date
 *                       balance:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 */
export {};
