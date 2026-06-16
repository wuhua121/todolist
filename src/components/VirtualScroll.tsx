import { useCallback, useEffect, useRef, useState } from "react";

interface VirtualScrollProps {
  data: any[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
  renderItem: (item: any) => React.ReactNode;
}

export default function VirtualScroll({ data, itemHeight, containerHeight, renderItem, overscan = 5, }: VirtualScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const [scrollTop, setScrollTop] = useState(0)

  const totalHeight = data.length * itemHeight
  const visibleCount = Math.ceil(containerHeight / itemHeight)
  const startIndex = Math.floor(scrollTop / itemHeight)
  const endIndex = startIndex + visibleCount

  const startIndexOver = Math.max(0, startIndex - overscan)
  const endIndexOver = Math.min(data.length, endIndex + overscan)

  // 可见的data
  const visibleData = data.slice(startIndexOver, endIndexOver)

  // 偏移量
  const offsetY = startIndexOver * itemHeight


  const handleScroll = useCallback(() => {
    setScrollTop(containerRef.current?.scrollTop || 0)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener('scroll', handleScroll)
      return () => {
        container.removeEventListener('scroll', handleScroll)
      }
    }
  }, [handleScroll])


  return (
    <div className="virtual-scroll" ref={containerRef} style={{
      height: containerHeight,
      position: 'relative',
      overflow: 'auto',
    }}>
      <div className="virtual-scroll-content" style={{ width: '100%', height: totalHeight }}>
        {/* 实际渲染区域 */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', transform: `translateY(${offsetY}px)` }}>
          {
            visibleData.map((item) => renderItem(item))}
        </div>
      </div>
    </div>
  );
}