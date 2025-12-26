# **App Name**: PartsPro

## Core Features:

- Lead/Enquiry Tracking: Record and track initial leads/enquiries, linking them to a specific salesperson and team/branch.  Store salesperson ID, team/branch and commission slab.
- Quotation Generation and Tracking: Create quotations from leads, linking them to a specific salesperson. Track the quotation's status and generate conversion ratios.
- Sales Order Management: Convert quotations to sales orders, associating them with the salesperson and sales team.  Lock approved sales orders for auditability.
- Delivery Note Generation: Generate delivery notes from sales orders, maintaining the salesperson association.
- Invoice Generation: Generate invoices from delivery notes, triggering commission calculation (but not execution).
- Commission Calculation Engine: Automatically calculate salesperson commission based on the selected model (flat %, margin-based, slab-based, collection-based, or hybrid) upon invoice generation.  Make amounts editable only by admins.
- Performance Dashboard: Visualize sales performance, conversion rates, and commission payouts per salesperson and team, including sales order funnel.

## Style Guidelines:

- Primary color: A saturated blue (#29ABE2) representing reliability and efficiency, critical for business operations. This is easy to read against a light background.
- Background color: Light gray (#F0F2F5), a clean and neutral backdrop to ensure clarity and focus on data presentation.
- Accent color: Green (#90EE90), analogous to blue. It is for positive confirmations such as successfully logged events.
- Body and headline font: 'Inter', a sans-serif font, chosen for its clean and modern appearance, ensuring readability for reports and data tables.
- Use a set of minimalist icons to represent sales stages, team roles, and actions, enhancing user navigation and experience.
- Implement a clear, data-driven layout, with consistent spacing and alignment to provide easy scanning and interpretation of sales data.
- Use subtle transition animations when moving between sales stages to provide a sense of progression and accomplishment.