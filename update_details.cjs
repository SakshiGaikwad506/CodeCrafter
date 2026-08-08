const fs = require('fs');
let code = fs.readFileSync('src/components/CaseDetailsModal.tsx', 'utf-8');

code = code.replace("interface Props {", "interface Props {\n  evidence: any[];");

code = code.replace("({ caseData, onClose, darkMode = true }) => {", "({ caseData, onClose, evidence = [], darkMode = true }) => {");

code = code.replace("<div>\\n                    <span className={`text-xs font-bold uppercase tracking-wider ${theme.textMuted} block mb-1`}>Evidence Files</span>\\n                    <p className={`font-medium ${theme.text}`}>{evidence.length} file(s) attached</p>\\n                  </div>",
`                  <div>
                    <span className={\`text-xs font-bold uppercase tracking-wider \${theme.textMuted} block mb-2\`}>Evidence Files</span>
                    {caseEvidence.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        {caseEvidence.map((e: any, i: number) => (
                          <div key={i} className={\`flex items-center gap-2 p-2 rounded bg-black/20 border \${theme.border}\`}>
                            <FileText className="w-4 h-4 text-red-500" />
                            <div className="flex-1 overflow-hidden">
                              <p className={\`text-xs font-bold \${theme.text} truncate\`}>{e.fileName || e.desc}</p>
                              <p className={\`text-[10px] \${theme.textMuted}\`}>{e.type}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className={\`font-medium \${theme.text}\`}>No evidence attached</p>
                    )}
                  </div>`);

code = code.replace("const witnesses = typeof caseData.witnesses === 'string' ? tryParseJSON(caseData.witnesses) : caseData.witnesses || [];", 
  "const witnesses = typeof caseData.witnesses === 'string' ? tryParseJSON(caseData.witnesses) : caseData.witnesses || [];\n  const caseEvidence = evidence.filter((e: any) => e.caseId === caseData.caseId || e.caseId === caseData.id);");

fs.writeFileSync('src/components/CaseDetailsModal.tsx', code);
