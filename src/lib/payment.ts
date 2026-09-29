export type PaymentMethod = "mtn" | "moov" | "celtiis" | "card";

export async function processPayment(): Promise<{ success: true; orderNumber: string }> {
  await new Promise((resolve) => window.setTimeout(resolve, 3400));
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return { success: true, orderNumber: `R31-${suffix}` };
}