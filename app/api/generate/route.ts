import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { auditType, entityType, industry, revenue, employees, fiscalYear, priorAuditFindings, areasOfConcern } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'OPENAI_API_KEY is not configured' }, { status: 500 });

    const prompt = `You are an expert auditor and compliance specialist. Generate a comprehensive audit preparation checklist and documentation plan.

**Audit Context**
- Audit Type: ${auditType}
- Entity Type: ${entityType}
- Industry: ${industry || 'General'}
- Annual Revenue: $${revenue || 0}
- Number of Employees: ${employees || 'N/A'}
- Fiscal Year End: ${fiscalYear || 'N/A'}
- Prior Audit Findings: ${priorAuditFindings || 'None reported'}
- Known Issues / Areas of Concern: ${areasOfConcern || 'None specified'}

Generate a comprehensive audit preparation document in markdown format covering:

1. **Audit Preparation Timeline** — Week-by-week countdown to audit start date
2. **Document Request List** — Complete list of documents needed organized by category:
   - Financial statements and reconciliations
   - Bank statements and reconciliations
   - Accounts receivable / payable aging
   - Inventory records
   - Payroll records
   - Contracts and agreements
   - Board/management meeting minutes
   - Tax returns and filings
3. **Checklist by Audit Area** — Specific procedures and prep steps for:
   - Cash and bank balances
   - Receivables and revenue recognition
   - Payables and expenses
   - Inventory and fixed assets
   - Debt and equity
   - Related party transactions
4. **Internal Controls Testing Prep** — Documentation to have ready for controls walkthroughs
5. **Compliance Checklist** — ${auditType.includes('compliance') ? 'Compliance-specific requirements' : 'Key compliance areas to verify'}
6. **Staff Preparation** — Who should be available during the audit and what to prepare
7. **IT/Systems Readiness** — ${auditType === 'it' ? 'IT audit-specific preparation' : 'ERP and accounting system access for auditors'}
8. **Addressing Prior Findings** — How to close out ${priorAuditFindings ? 'prior audit findings' : 'any outstanding items'}
9. **Audit Exit Checklist** — Items to confirm before auditors leave
10. **Post-Audit Follow-Up** — Management response template and remediation tracking

Use checkbox-style formatting (e.g., [ ], [x]) for actionable checklist items. Be thorough and specific.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 2500,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API request failed');
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
