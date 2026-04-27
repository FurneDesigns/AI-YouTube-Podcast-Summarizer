/**
 * Dashboard / saved summaries / projects strings.
 */
export const dashboard: Record<string, string> = {
  "dashboard.eyebrow": "Dashboard",
  "dashboard.greeting.prefix": "Hey",
  "dashboard.greeting.suffix": ".",
  "dashboard.subtitle":
    "Here’s your account, your plan, and everything you’ve summarized.",
  "dashboard.cta.new": "New summary",

  "dashboard.plan.eyebrow": "Current plan",
  "dashboard.plan.scope.total": "Lifetime",
  "dashboard.plan.scope.monthly": "Monthly",
  "dashboard.plan.free_desc": "Free tier · 2 hours of summarization total",
  "dashboard.plan.cta.upgrade": "Upgrade",
  "dashboard.plan.cta.manage": "Manage plan",

  "dashboard.stats.summaries": "Summaries",
  "dashboard.stats.summaries.hint": "Saved across your history",
  "dashboard.stats.summaries.hint.empty": "Run your first summary",
  "dashboard.stats.video_processed": "Video processed",
  "dashboard.stats.video_processed.hint.empty": "Nothing yet",
  "dashboard.stats.minutes_short": "min total",
  "dashboard.stats.time_saved": "Time saved",
  "dashboard.stats.time_saved.hint": "vs. watching every video full length",
  "dashboard.stats.time_saved.hint.empty": "Once you summarize a video",
  "dashboard.stats.top_lang": "Top language",
  "dashboard.stats.top_lang.hint.empty": "Run a summary to see it",
  "dashboard.stats.minutes": "Minutes saved",
  "dashboard.stats.account": "Account",

  /* Meter labels (plan card) */
  "meter.label.video": "Video & audio",
  "meter.label.tokens": "Text generation",
  "meter.label.images": "AI media",
  "meter.unit.video": "h:mm:ss",
  "meter.unit.tokens": "tokens",
  "meter.unit.images": "images",
  "meter.scope.total": "lifetime",
  "meter.scope.monthly": "monthly",
  "meter.left": "left",

  /* Activity log (hub D·03) */
  "dashboard.activity.label": "Activity",
  "dashboard.activity.title.a": "Recent",
  "dashboard.activity.title.b": "moves",
  "dashboard.activity.action.summarized": "Summarized",
  "dashboard.activity.empty":
    "No activity yet. Pick a tool above to start.",

  /* Per-context stat hints */
  "dashboard.stats.hub.summaries.hint": "{thisMonth} this month",
  "dashboard.stats.hub.words": "Words digested",
  "dashboard.stats.hub.words.hint": "Pulled out of transcripts",
  "dashboard.stats.hub.words.empty": "Once you summarize, it adds up fast",
  "dashboard.stats.hub.languages": "Languages",
  "dashboard.stats.hub.languages.hint": "Source languages you've handled",
  "dashboard.stats.hub.languages.empty": "Multilingual from day one",
  "dashboard.stats.hub.tools_used": "Tools used",
  "dashboard.stats.hub.tools_used.hint": "Across your history",
  "dashboard.stats.hub.tools_used.empty": "Try a tool to start",
  "dashboard.stats.hub.member_since": "Member since",
  "dashboard.stats.hub.member_since.hint": "Welcome to the hub",
  "dashboard.stats.tool.usage_label": "Quota",
  "dashboard.stats.tool.usage_hint": "On the {plan} plan",
  "dashboard.stats.tool.status": "Status",
  "dashboard.stats.tool.status.live": "Live now",
  "dashboard.stats.tool.status.stub": "On the way",
  "dashboard.stats.tool.section_eyebrow": "Tool",

  /* Hub directory */
  "dashboard.hub.eyebrow": "Tools",
  "dashboard.hub.title.a": "Pick a tool to",
  "dashboard.hub.title.b": "get going",
  "dashboard.hub.subtitle":
    "Every tool runs on the same plan. Switch any time — your work stays in one place.",
  "dashboard.hub.section.label": "Your hub",
  "dashboard.hub.open": "Open",

  "dashboard.start.eyebrow": "Start a summary",
  "dashboard.start.title.a": "Paste a",
  "dashboard.start.title.b": "YouTube",
  "dashboard.start.title.c": "URL.",

  "dashboard.history.eyebrow": "History",
  "dashboard.history.title": "Your summaries.",
  "dashboard.history.empty": "You haven’t saved any summaries yet.",
  "dashboard.history.empty.cta": "Try your first summary",
  "dashboard.history.empty.archive": "Nothing archived yet.",
  "dashboard.history.empty.search": "No summaries match your filters.",

  "dashboard.filter.search.placeholder": "Search title, summary, topics…",
  "dashboard.filter.archive": "Archive",
  "dashboard.filter.label": "Filter",
  "dashboard.filter.all": "All",
  "dashboard.filter.unfiled": "Unfiled",

  "dashboard.project.new": "New project",
  "dashboard.project.placeholder": "Project name…",
  "dashboard.project.create": "Create",
  "dashboard.project.delete.title": "Delete this project?",
  "dashboard.project.delete.body":
    "Summaries inside this project will be moved to Unfiled — they won’t be deleted.",

  "dashboard.summary.aria.actions": "Card actions",
  "dashboard.summary.move": "Move to project",
  "dashboard.summary.archive": "Archive",
  "dashboard.summary.unarchive": "Restore from archive",
  "dashboard.summary.delete": "Delete",
  "dashboard.summary.delete.title": "Delete this summary?",
  "dashboard.summary.delete.body":
    "This is permanent. The transcript and AI output will be removed from your account.",
  "dashboard.summary.no_projects":
    "No projects yet — create one from the filter bar.",

  "dashboard.summary.view": "View full summary",
  "dashboard.summary.hide": "Hide details",
  "dashboard.summary.archived": "Archived",
};
