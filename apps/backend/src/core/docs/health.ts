/**
 * @openapi
 * tags:
 *   name: Health
 *   description: Health check endpoints
 * 
 * components:
 *   schemas:
 *     HealthCheck:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: "ok"
 *         timestamp:
 *           type: string
 *           format: date-time
 *           example: "2024-01-01T00:00:00.000Z"
 *         uptime:
 *           type: number
 *           example: 123.456
 *       required: [status, timestamp, uptime]
 *     
 *     ApiResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Whether the request was successful
 *           example: true
 *         data:
 *           type: object
 *           description: Response data
 *         error:
 *           type: object
 *           nullable: true
 *           properties:
 *             message:
 *               type: string
 *               description: Error message
 *             field:
 *               type: string
 *               nullable: true
 *               description: Field that caused the error
 *       required: [success]
 *     
 *     Error:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         error:
 *           type: object
 *           properties:
 *             message:
 *               type: string
 *               example: "Account not found"
 *             field:
 *               type: string
 *               nullable: true
 *               example: "id"
 *       required: [success, error]
 *     
 *     ValidationError:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         error:
 *           type: object
 *           properties:
 *             message:
 *               type: string
 *               example: "Validation failed"
 *             field:
 *               type: string
 *               nullable: true
 *               example: "code"
 *       required: [success, error]
 * 
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     description: Returns the health status of the API
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthCheck'
 */
export {};
