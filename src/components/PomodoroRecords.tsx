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
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#1E1E3A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h3 className="text-lg font-medium text-white">编辑记录</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-white/60">日期</label>
            <input
              type="date"
              value={record.date}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/70 focus:outline-none focus:border-white/30"
              disabled
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/60">开始时间</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/70 focus:outline-none focus:border-white/30"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/60">结束时间</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/70 focus:outline-none focus:border-white/30"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/60">专注时长（分钟）</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              max="120"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/70 focus:outline-none focus:border-white/30"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-white/60">标签</label>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTag(t)}
                  className={`px-3 py-1 rounded-full text-sm transition-all ${
                    tag === t
                      ? 'bg-red-400 text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  {t}
                </button>
              ))}
              {!showTagInput ? (
                <button
                  onClick={() => setShowTagInput(true)}
                  className="px-3 py-1 rounded-full text-sm bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60 transition-all flex items-center gap-1"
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
                    className="px-3 py-1 rounded-full text-sm bg-white/5 border border-white/20 text-white/70 placeholder:text-white/30 focus:outline-none focus:border-white/40"
                    autoFocus
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-2 py-1 rounded-full text-sm bg-white/10 text-white/50 hover:text-white hover:bg-white/20 transition-all"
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
              className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 rounded-lg bg-red-400 text-white hover:bg-red-500 transition-all"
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
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm bg-[#1E1E3A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <Trash2 size={24} className="text-red-400" />
          </div>
          <h3 className="text-lg font-medium text-white text-center mb-2">
            确认删除
          </h3>
          <p className="text-sm text-white/60 text-center mb-6">
            确定要删除{count > 1 ? `选中的 ${count} 条` : '这条'}记录吗？此操作无法撤销。
          </p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all"
            >
              取消
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2 rounded-lg bg-red-400 text-white hover:bg-red-500 transition-all"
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

  const position = componentPositions.recordsModal || { x: 50, y: 50, width: 600 };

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
    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#1E1E3A]">
      <h2 className="text-xl font-medium text-white">专注记录</h2>
      <button
        onClick={handleClose}
        className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
      >
        <X size={16} />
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
        minWidth={320}
        minHeight={400}
        isModal={true}
        onClose={handleClose}
        className="bg-[#1E1E3A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col"
        isActive={activeModal === 'records'}
        onActivate={() => setActiveModal('records')}
      >
        <div className="flex flex-col" style={{ maxHeight: 'calc(95vh - 80px)' }}>
          <div className="p-4 border-b border-white/10 space-y-3">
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
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/70 placeholder:text-white/30 focus:outline-none focus:border-white/30"
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-white/40" />
              <input
                type="date"
                value={selectedDate || ''}
                onChange={(e) => setSelectedDate(e.target.value || null)}
                className="flex-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white/70 text-sm focus:outline-none focus:border-white/30"
              />
              {selectedDate && (
                <button
                  onClick={() => setSelectedDate(null)}
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-all"
                >
                  <XIcon size={14} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={14} className="text-white/40 flex-shrink-0" />
              <button
                onClick={() => setSelectedTag(null)}
                className={`px-2 py-1 rounded-full text-xs transition-all ${
                  selectedTag === null
                    ? 'bg-red-400 text-white'
                    : 'bg-white/10 text-white/50 hover:bg-white/20'
                }`}
              >
                全部
              </button>
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`px-2 py-1 rounded-full text-xs transition-all ${
                    selectedTag === tag
                      ? 'bg-red-400 text-white'
                      : 'bg-white/10 text-white/50 hover:bg-white/20'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {selectedIds.length > 0 && (
            <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm text-white/70">
                已选择 {selectedIds.length} 条记录
              </span>
              <button
                onClick={handleBatchDelete}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all text-sm"
              >
                <Trash2 size={14} />
                <span>批量删除</span>
              </button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4">
            {filteredRecords.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Clock size={48} className="text-white/20 mb-4" />
                <p className="text-white/40 text-sm">暂无专注记录</p>
              </div>
            ) : (
              <div className="space-y-6">
                {groupedRecords.map(({ date, items }) => (
                  <div key={date}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-1 h-4 bg-red-400 rounded-full" />
                      <span className="text-sm font-medium text-white/80">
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
                          className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                            selectedIds.includes(record.id)
                              ? 'bg-red-500/10 border-red-500/30'
                              : 'bg-white/5 border-white/10 hover:border-white/20'
                          }`}
                        >
                          <button
                            onClick={() => handleToggleSelect(record.id)}
                            className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              selectedIds.includes(record.id)
                                ? 'border-red-400 bg-red-400'
                                : 'border-white/30 hover:border-white/50'
                            }`}
                          >
                            {selectedIds.includes(record.id) && (
                              <Check size={12} className="text-white" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-white/70">{record.startTime}</span>
                              <span className="text-white/30">→</span>
                              <span className="text-white/70">{record.endTime}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-white/50">
                                {formatDuration(record.duration)}
                              </span>
                              {record.tag && (
                                <span className="px-2 py-0.5 rounded-full text-xs bg-red-500/20 text-red-400">
                                  {record.tag}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setEditingRecord(record)}
                              className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-all"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDelete(record.id)}
                              className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-red-400 hover:bg-red-500/20 transition-all"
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
            <div className="px-4 py-3 border-t border-white/10">
              <button
                onClick={handleSelectAll}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-all text-sm"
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
          count={deleteConfirm.count}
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