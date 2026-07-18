import { useState, useRef, useCallback, useEffect } from 'react';
import { ComponentPosition } from '../store/timerStore';

interface DraggablePanelProps {
  componentId: string;
  position: ComponentPosition;
  onPositionChange: (position: Partial<ComponentPosition>) => void;
  header?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  draggable?: boolean;
  resizable?: boolean;
  minWidth?: number;
  minHeight?: number;
  isModal?: boolean;
  onClose?: () => void;
  isActive?: boolean;
  onActivate?: () => void;
}

export function DraggablePanel({
  componentId,
  position,
  onPositionChange,
  header,
  children,
  className = '',
  draggable = true,
  resizable = false,
  minWidth = 300,
  minHeight = 200,
  isModal = false,
  onClose,
  isActive = false,
  onActivate,
}: DraggablePanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!draggable || isResizing) return;
    e.preventDefault();
    setIsDragging(true);
    const rect = panelRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  }, [draggable, isResizing]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      const containerWidth = window.innerWidth;
      const containerHeight = window.innerHeight;
      const rect = panelRef.current?.getBoundingClientRect();
      if (!rect) return;

      let newX = e.clientX - dragOffset.x;
      let newY = e.clientY - dragOffset.y;

      newX = Math.max(0, Math.min(newX, containerWidth - rect.width));
      newY = Math.max(0, Math.min(newY, containerHeight - rect.height));

      onPositionChange({ x: newX, y: newY });
    }

    if (isResizing) {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;

      let newWidth = Math.max(minWidth, resizeStart.width + deltaX);
      let newHeight = Math.max(minHeight, resizeStart.height + deltaY);

      const containerWidth = window.innerWidth;
      const containerHeight = window.innerHeight;
      const currentX = position.x || 0;
      const currentY = position.y || 0;

      if (currentX + newWidth > containerWidth) {
        newWidth = containerWidth - currentX;
      }
      if (currentY + newHeight > containerHeight) {
        newHeight = containerHeight - currentY;
      }

      onPositionChange({ width: newWidth, height: newHeight });
    }
  }, [isDragging, isResizing, dragOffset, resizeStart, onPositionChange, minWidth, minHeight, position.x, position.y]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    if (!resizable) return;
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    const rect = panelRef.current?.getBoundingClientRect();
    if (rect) {
      setResizeStart({
        x: e.clientX,
        y: e.clientY,
        width: rect.width,
        height: rect.height,
      });
    }
  }, [resizable]);

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

  const style: React.CSSProperties = {
    position: 'absolute',
    left: typeof position.x === 'number' ? `${position.x}px` : '50%',
    top: typeof position.y === 'number' ? `${position.y}px` : '50%',
    transform: typeof position.x === 'number' && typeof position.y === 'number' ? 'none' : 'translate(-50%, -50%)',
    width: position.width ? `${position.width}px` : 'auto',
    height: position.height ? `${position.height}px` : 'auto',
    maxWidth: '95vw',
    maxHeight: '95vh',
  };

  if (isModal) {
    style.position = 'fixed';
    style.zIndex = isActive ? 150 : 100;
  }

  const handlePanelClick = useCallback(() => {
    if (onActivate) {
      onActivate();
    }
  }, [onActivate]);

  return (
    <div
      ref={panelRef}
      style={style}
      className={`${className} ${draggable ? 'cursor-move' : ''}`}
      onClick={handlePanelClick}
    >
      {header && draggable && (
        <div
          className="flex-shrink-0 select-none"
          onMouseDown={handleMouseDown}
        >
          {header}
        </div>
      )}
      <div className={!header && draggable ? 'cursor-move' : ''}>
        {children}
      </div>
      {resizable && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-center justify-center"
          onMouseDown={handleResizeStart}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M12 4L12 12M12 12L4 12M12 12L16 16M4 12L0 16"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

interface DraggableWrapperProps {
  componentId: string;
  position: ComponentPosition;
  onPositionChange: (position: Partial<ComponentPosition>) => void;
  children: React.ReactNode;
  className?: string;
}

export function DraggableWrapper({
  componentId,
  position,
  onPositionChange,
  children,
  className = '',
}: DraggableWrapperProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;

    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;

    let newX = e.clientX - dragOffset.x;
    let newY = e.clientY - dragOffset.y;

    newX = Math.max(0, Math.min(newX, containerWidth - rect.width));
    newY = Math.max(0, Math.min(newY, containerHeight - rect.height));

    const percentX = (newX / containerWidth) * 100;
    const percentY = (newY / containerHeight) * 100;

    onPositionChange({ x: Math.round(percentX), y: Math.round(percentY) });
  }, [isDragging, dragOffset, onPositionChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${position.x}%`,
    top: `${position.y}%`,
    transform: 'translate(-50%, -50%)',
  };

  return (
    <div
      ref={wrapperRef}
      style={style}
      className={`${className} cursor-move select-none`}
      onMouseDown={handleMouseDown}
    >
      {children}
    </div>
  );
}