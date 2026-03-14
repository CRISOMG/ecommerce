import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/medusa"

export default async function odooOrderSyncHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const logger = container.resolve("logger")
  const odooUrl = process.env.ODOO_URL
  const odooDb = process.env.ODOO_DB
  const odooUser = process.env.ODOO_USER
  const odooPassword = process.env.ODOO_PASSWORD

  logger.info(`[Odoo Sync] Received order.placed event for order: ${data.id}`)

  // TODO: Implement Odoo XML-RPC logic here
  // Reference specs/01-medusa-odoo-sync.md for the specification
  if (!odooUrl || !odooDb || !odooUser || !odooPassword) {
    logger.warn("[Odoo Sync] Missing Odoo credentials in environment variables. Skipping sync.")
    return
  }
}

export const config: SubscriberConfig = {
  event: "order.placed",
}
