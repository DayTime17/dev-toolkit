import { useState } from 'react';
import { X, Search, Trash2, Edit2, Calendar, Check, X as XIcon, Clock, Tag, Plus } from 'lucide-react';
import { useTimerStore, PomodoroRecord } from '../store/timerStore';
import { playClickSound } from '../utils/audio';
import { DraggablePanel } from './DraggablePanel';

interface EditRecordModalProps {
  record: PomodoroRecord;
  onSave: (id: string, updates: Partial<PomodoroRecord>) => void;
  onClose: () => void;
}

function EditRecordModal({ record, onSave, onClose }: EditRecordModalProps) {
  const { tags, addTag } = useTimerStore();
  const [startTime, setStartTime] = useState(record.startTime);
  const [endTime, setEndTime] = useState(record.endTime);
  const [duration, setDuration] = useState(record.duration.toString());
  const [tag, setTag] = useState(record.tag);
  const [showTagInput, setShowTagInput] = useState(false);
  const [newTag, setNewTag] = useState('');

  const handleSave = () => {
    playClickSound();
    onSave(record.id, {
      startTime,
      endTime,
      duration: parseInt(duration) || 0,
      tag,
    });
    onClose();
  };

  const handleAddTag = () => {
    if (newTag.trim()) {
      addTag(newTag.trim());
      setTag(newTag.trim());
      setNewTag('');
      setShowTagInput(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#0F0F1A] rounded-2xl border border-white/8 shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/8 bg-[#0F0F1A]/80 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%)',
                boxShadow: '0 0 16px rgba(139, 92, 246, 0.3)',
              }}
            >
              <Edit2 size={18} className="text-white" />
            </div>
            <h3 className="text-lg font-medium text-white">编辑记录</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-white/50">日期</label>
            <input
              type="date"
              value={record.date}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/8 rounded-xl text-white/70 focus:outline-none focus:border-white/25 transition-all"
              disabled
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/50">开始时间</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/8 rounded-xl text-white/70 focus:outline-none focus:border-white/25 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/50">结束时间</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/8 rounded-xl text-white/70 focus:outline-none focus:border-white/25 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/50">专注时长（分钟）</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              max="120"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/8 rounded-xl text-white/70 focus:outline-none focus:border-white/25 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/50">标签</label>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTag(t)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    tag === t
                      ? 'bg-red-400 text-white shadow-lg shadow-red-500/20'
                      : 'bg-white/6 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
              {!showTagInput ? (
                <button
                  onClick={() => setShowTagInput(true)}
                  className="px-3 py-1.5 rounded-full text-sm bg-white/5 text-white/40 hover:bg-white/8 hover:text-white/60 transition-all flex items-center gap-1"
                >
                  <Plus size={14} />
                  <span>添加</span>
                </button>
              ) : (
                <div className="flex gap-1">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                    placeholder="新标签"
                    className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/15 text-white/70 placeholder:text-white/30 focus:outline-none focus:border-white/30"
                    autoFocus
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-2 py-1.5 rounded-full text-sm bg-white/8 text-white/50 hover:text-white hover:bg-white/15 transition-all"
                  >
                    <Check size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/8 text-white/60 hover:text-white hover:bg-white/12 transition-all duration-300"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2.5 rounded-xl text-white hover:shadow-lg transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #FF7B7B 0%, #FF9F9F 100%)',
                boxShadow: '0 0 20px rgba(255, 123, 123, 0.3)',
              }}
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ConfirmDeleteModalProps {
  count: number;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDeleteModal({ count, onConfirm, onCancel }: ConfirmDeleteModalProps) {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in-up"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm bg-[#0F0F1A] rounded-2xl border border-white/8 shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 text-center">
          <div 
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{
              background: 'rgba(255, 123, 123, 0.15)',
            }}
          >
            <Trash2 size={28} className="text-red-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">
            确认删除
          </h3>
          <p className="text-sm text-white/50 mb-6">
            确定要删除{count > 1 ? `选中的 ${count} 条` : '这条'}记录吗？此操作无法撤销。
          </p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/8 text-white/60 hover:text-white hover:bg-white/12 transition-all duration-300"
            >
              取消
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 rounded-xl text-white hover:shadow-lg transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #FF7B7B 0%, #FF9F9F 100%)',
                boxShadow: '0 0 20px rgba(255, 123, 123, 0.3)',
              }}
            >
              删除
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PomodoroRecords() {
  const {
    showRecords,
    records,
    searchQuery,
    selectedDate,
    tags,
    toggleRecords,
    deleteRecord,
    deleteSelectedRecords,
    updateRecord,
    setSearchQuery,
    setSelectedDate,
    componentPositions,
    updateComponentPosition,
    activeModal,
    setActiveModal,
  } = useTimerStore();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingRecord, setEditingRecord] = useState<PomodoroRecord | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ ids: string[]; count: number } | null>(null);
  const [batchDeleteConfirm, setBatchDeleteConfirm] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const position = componentPositions.recordsModal || { x: 50, y: 50, width: 620 };

  if (!showRecords) return null;

  const handleClose = () => {
    playClickSound();
    toggleRecords(false);
    setSelectedIds([]);
    setEditingRecord(null);
    setDeleteConfirm(null);
    setBatchDeleteConfirm(false);
  };

  const handleSelectAll = () => {
    playClickSound();
    if (selectedIds.length === filteredRecords.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredRecords.map((r) => r.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    playClickSound();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleDelete = (id: string) => {
    playClickSound();
    setDeleteConfirm({ ids: [id], count: 1 });
  };

  const handleBatchDelete = () => {
    playClickSound();
    setBatchDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteSelectedRecords(deleteConfirm.ids);
      setSelectedIds((prev) => prev.filter((id) => !deleteConfirm!.ids.includes(id)));
      setDeleteConfirm(null);
    }
  };

  const confirmBatchDelete = () => {
    deleteSelectedRecords(selectedIds);
    setSelectedIds([]);
    setBatchDeleteConfirm(false);
  };

  const groupRecordsByDate = () => {
    const groups: Record<string, PomodoroRecord[]> = {};
    filteredRecords.forEach((record) => {
      if (!groups[record.date]) {
        groups[record.date] = [];
      }
      groups[record.date].push(record);
    });
    return Object.entries(groups)
      .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
      .map(([date, items]) => ({ date, items }));
  };

  const filteredRecords = records.filter((record) => {
    const matchesSearch = searchQuery === '' ||
      record.date.includes(searchQuery) ||
      record.startTime.includes(searchQuery) ||
      record.endTime.includes(searchQuery) ||
      record.tag.includes(searchQuery);
    const matchesDate = !selectedDate || record.date === selectedDate;
    const matchesTag = !selectedTag || record.tag === selectedTag;
    return matchesSearch && matchesDate && matchesTag;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return '今天';
    if (date.toDateString() === yesterday.toDateString()) return '昨天';
    return date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' });
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}分钟`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
  };

  const groupedRecords = groupRecordsByDate();

  const header = (
    <div className="flex items-center justify-between p-6 border-b border-white/8 bg-[#0F0F1A]/80 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div 
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
            boxShadow: '0 0 16px rgba(59, 130, 246, 0.3)',
          }}
        >
          <Clock size={18} className="text-white" />
        </div>
        <h2 className="text-lg font-medium text-white">专注记录</h2>
      </div>
      <button
        onClick={handleClose}
        className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
      >
        <X size={18} />
      </button>
    </div>
  );

  return (
    <>
      <DraggablePanel
        componentId="recordsModal"
        position={position}
        onPositionChange={(pos) => updateComponentPosition('recordsModal', pos)}
        header={header}
        draggable={true}
        resizable={true}
        minWidth={340}
        minHeight={420}
        isModal={true}
        onClose={handleClose}
        className="bg-[#0F0F1A] rounded-2xl border border-white/8 shadow-2xl overflow-hidden flex flex-col"
        isActive={activeModal === 'records'}
        onActivate={() => setActiveModal('records')}
      >
        <div className="flex flex-col" style={{ maxHeight: 'calc(95vh - 90px)' }}>
          <div className="p-4 border-b border-white/6 space-y-3">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
              />
              <input
                type="text"
                placeholder="搜索日期、时间、标签..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/8 rounded-xl text-white/70 placeholder:text-white/30 focus:outline-none focus:border-white/25 transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-white/40" />
              <input
                type="date"
                value={selectedDate || ''}
                onChange={(e) => setSelectedDate(e.target.value || null)}
                className="flex-1 px-3 py-2 bg-white/5 border border-white/8 rounded-xl text-white/70 text-sm focus:outline-none focus:border-white/25 transition-all"
              />
              {selectedDate && (
                <button
                  onClick={() => setSelectedDate(null)}
                  className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/15 transition-all duration-300"
                >
                  <XIcon size={14} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={14} className="text-white/40 flex-shrink-0" />
              <button
                onClick={() => setSelectedTag(null)}
                className={`px-2.5 py-1.5 rounded-full text-xs transition-all ${
                  selectedTag === null
                    ? 'bg-red-400 text-white shadow-lg shadow-red-500/20'
                    : 'bg-white/6 text-white/50 hover:bg-white/10'
                }`}
              >
                全部
              </button>
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`px-2.5 py-1.5 rounded-full text-xs transition-all ${
                    selectedTag === tag
                      ? 'bg-red-400 text-white shadow-lg shadow-red-500/20'
                      : 'bg-white/6 text-white/50 hover:bg-white/10'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="px-4 py-3 bg-white/4 border-b border-white/6 flex items-center justify-between">
              <span className="text-sm text-white/60">
                已选择 {selectedIds.length} 条记录
              </span>
              <button
                onClick={handleBatchDelete}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-all text-sm"
              >
                <Trash2 size={14} />
                <span>批量删除</span>
              </button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4">
            {filteredRecords.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <Clock size={56} className="text-white/6 mb-4" />
                <p className="text-white/40 text-sm">暂无专注记录</p>
                <p className="text-white/30 text-xs mt-1">开始你的第一个专注时段吧</p>
              </div>
            ) : (
              <div className="space-y-6">
                {groupedRecords.map(({ date, items }) => (
                  <div key={date}>
                    <div className="flex items-center gap-2 mb-3">
                      <div 
                        className="w-1.5 h-5 rounded-full"
                        style={{
                          background: 'linear-gradient(180deg, #FF7B7B 0%, #A78BFA 100%)',
                        }}
                      />
                      <span className="text-sm font-medium text-white/70">
                        {formatDate(date)}
                      </span>
                      <span className="text-xs text-white/40">
                        ({items.length} 条)
                      </span>
                    </div>
                    <div className="space-y-2">
                      {items.map((record) => (
                        <div
                          key={record.id}
                          className={`group relative flex items-start gap-3 p-4 rounded-xl border transition-all duration-300 cursor-pointer
                            ${selectedIds.includes(record.id)
                              ? 'bg-red-500/10 border-red-500/30'
                              : 'bg-white/4 border-white/8 hover:border-white/15 hover:bg-white/6'
                            }`}
                          onClick={() => handleToggleSelect(record.id)}
                        >
                          <button
                            className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              selectedIds.includes(record.id)
                                ? 'border-red-400 bg-red-400'
                                : 'border-white/25 group-hover:border-white/40'
                            }`}
                          >
                            {selectedIds.includes(record.id) && (
                              <Check size={12} className="text-white" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-white/60">{record.startTime}</span>
                              <span className="text-white/25">→</span>
                              <span className="text-white/60">{record.endTime}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-xs text-white/50">
                                {formatDuration(record.duration)}
                              </span>
                              {record.tag && (
                                <span 
                                  className="px-2 py-0.5 rounded-full text-xs"
                                  style={{
                                    background: 'rgba(255, 123, 123, 0.15)',
                                    color: '#FF7B7B',
                                  }}
                                >
                                  {record.tag}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingRecord(record);
                              }}
                              className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-300"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(record.id);
                              }}
                              className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/20 transition-all duration-300"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {filteredRecords.length > 1 && selectedIds.length === 0 && (
            <div className="px-4 py-3 border-t border-white/8">
                <button
                  onClick={handleSelectAll}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-all text-sm"
                >
                  <input
                    type="checkbox"
                    checked={false}
                    className="w-4 h-4 rounded border-white/30 bg-transparent"
                    readOnly
                  />
                  <span>全选</span>
                </button>
              </div>
            )}
          </div>
        </DraggablePanel>

        {editingRecord && (
          <EditRecordModal
            record={editingRecord}
            onSave={updateRecord}
            onClose={() => setEditingRecord(null)}
          />
        )}

        {deleteConfirm && (
          <ConfirmDeleteModal
            count={1}
            onConfirm={confirmDelete}
            onCancel={() => setDeleteConfirm(null)}
          />
        )}

        {batchDeleteConfirm && (
          <ConfirmDeleteModal
            count={selectedIds.length}
            onConfirm={confirmBatchDelete}
            onCancel={() => setBatchDeleteConfirm(false)}
          />
        )}
      </>
  );
}