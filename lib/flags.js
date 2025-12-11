// Central flag management
export const FLAGS = {
  FLAG_1: "CTF{reconnaissance_complete_2025}",
  FLAG_2: "CTF{server_action_exploited_rce}",
  FLAG_3: "CTF{admin_panel_breached_2025}",
  FLAG_4: "CTF{remote_code_execution_achieved}",
  FLAG_5: "CTF{env_secrets_exposed_2025}",
  MASTER: "CTF{CVE_2025_55182_MASTER_HACKER}"
}

export function validateFlag(userFlag) {
  return Object.values(FLAGS).includes(userFlag)
}