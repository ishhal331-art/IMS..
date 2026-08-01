// Example Date Range Filtering Query
const { data } = await supabaseClient
  .from('sales')
  .select('*')
  .gte('created_at', startDate) // Greater than or equal to Start Date
  .lte('created_at', endDate);  // Less than or equal to End Date