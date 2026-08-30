import React, { useState } from 'react';
import { 
  Trello, 
  RefreshCw, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  Layers, 
  ArrowRight,
  Filter,
  Search,
  Tag
} from 'lucide-react';
import { JiraStory } from '../types';

interface JiraBacklogSyncProps {
  stories: JiraStory[];
  onBuildStory: (story: JiraStory) => void;
  onRefreshJira: () => void;
  isSyncing: boolean;
  jiraUrl: string;
  projectKey: string;
}

export const JiraBacklogSync: React.FC<JiraBacklogSyncProps> = ({
  stories,
  onBuildStory,
  onRefreshJira,
  isSyncing,
  jiraUrl,
  projectKey
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');

  const filteredStories = stories.filter(story => {
    const matchesSearch = story.summary.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          story.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          story.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = selectedPriority === 'All' || story.priority === selectedPriority;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Trello className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Atlassian Jira Backlog Synchronization
              </h2>
              <p className="text-xs text-slate-400">
                Staged in table <code className="text-cyan-300 font-mono">x_sn_build_jira_stories</code>. Select any story to auto-inject acceptance criteria into LAYA.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-mono">
            Project: <strong className="text-cyan-300">{projectKey}</strong> ({jiraUrl})
          </span>
          <button
            onClick={onRefreshJira}
            disabled={isSyncing}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-cyan-400' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Jira Backlog'}</span>
          </button>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-[#131B2E] border border-slate-800">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Jira keys, criteria..."
            className="w-full bg-[#0B0F19] text-slate-200 text-xs pl-9 pr-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs text-slate-400 font-medium">Priority:</span>
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="bg-[#0B0F19] text-slate-200 text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Priorities</option>
            <option value="Highest">Highest</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredStories.map((story) => (
          <div
            key={story.id}
            className="bg-[#1E293B]/70 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-5 shadow-lg transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-blue-950 text-blue-300 border border-blue-800">
                    {story.key}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    story.priority === 'Highest' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                    story.priority === 'High' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                    'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}>
                    {story.priority} Priority
                  </span>
                  <span className="text-xs font-mono text-cyan-300 font-bold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                    {story.storyPoints} SP
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Scope: <code className="text-slate-200">{story.targetScope}</code>
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">
                  {story.summary}
                </h3>
                <p className="text-xs text-slate-300">
                  {story.description}
                </p>

                {/* Acceptance Criteria Checklist */}
                <div className="pt-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Acceptance Criteria:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
                    {story.acceptanceCriteria.map((ac, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 bg-[#0B0F19]/60 px-2.5 py-1 rounded-lg border border-slate-800/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-[11px]">{ac}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Column */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-800">
                <div className="flex items-center gap-2">
                  <img
                    src={story.assignee.avatar}
                    alt={story.assignee.name}
                    className="w-6 h-6 rounded-full border border-slate-700 object-cover"
                  />
                  <span className="text-xs text-slate-400 font-medium">{story.assignee.name}</span>
                </div>

                <button
                  onClick={() => onBuildStory(story)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                  <span>Build with LAYA</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
