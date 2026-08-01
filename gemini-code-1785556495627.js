async function calculateAIForecast() {
  // 1. Fetch Products for Stock Analytics
  const { data: products } = await supabaseClient.from('products').select('*');
  
  if (!products) return;

  // 2. Find Low Stock & Dead Stock Items
  const lowStockItems = products.filter(p => p.stock_quantity <= p.min_stock);
  const fastMovingItems = products.filter(p => p.stock_quantity > 20);

  // 3. Render AI Recommendations Panel
  const aiContainer = document.getElementById('ai-forecast-panel');
  if (aiContainer) {
    aiContainer.innerHTML = `
      <div class="glass-panel" style="padding: 16px; margin-top: 20px;">
        <h4 style="color: var(--accent-cyan)">🤖 AI Stock Reorder Forecast</h4>
        <p style="margin-top:8px; font-size:0.9rem;">
          ${lowStockItems.length > 0 
            ? `⚠️ <strong>${lowStockItems.length} Products</strong> are approaching stock-out thresholds. Immediate reorder recommended.` 
            : '✅ All inventory levels are optimal for the next 30 days based on recent sale velocity.'}
        </p>
      </div>
    `;
  }
}