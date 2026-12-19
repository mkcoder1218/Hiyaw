import { agentFullText } from '../../lib/agent-content';
export const dynamic = 'force-static';
export function GET() {
  return new Response(agentFullText(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Signal': 'ai-train=no, search=yes, ai-input=yes' } });
}
