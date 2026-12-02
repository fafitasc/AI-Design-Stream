'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Link2, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import {
  AREA_ORDER,
  BOARD_ITEMS,
  STATUS_COLUMNS,
  VERSIONS,
  countBy,
  type BoardItem,
} from '@/lib/changelog/v5-board'

const ITEM_CLASS = 'flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm hover:bg-accent'

function isTypingTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
}

export default function ChangelogV5BoardPage() {
  const [query, setQuery] = useState('')
  const [area, setArea] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || isTypingTarget(event.target)) return
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BOARD_ITEMS.filter((item) => {
      if (area && item.area !== area) return false
      if (!q) return true
      return [item.id, item.title, item.area].some((value) => value.toLowerCase().includes(q))
    })
  }, [query, area])

  const statusCounts = countBy(BOARD_ITEMS, (item) => item.status)
  const areaCounts = countBy(BOARD_ITEMS, (item) => item.area)
  const byStatus = (status: BoardItem['status']) => visible.filter((item) => item.status === status)

  return (
    <div data-brand="betonline" className="dark flex h-svh overflow-hidden bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col gap-6 overflow-y-auto border-r border-border bg-card p-4 md:flex">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
            DS
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Demo library</p>
            <p className="truncate text-xs text-muted-foreground">Elements · changes · scenarios</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          <p className="px-2.5 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Versions</p>
          {VERSIONS.map((version) => (
            <div key={version.id} className={cn(ITEM_CLASS, version.id === 'v5' && 'bg-accent')}>
              <span className="flex items-center gap-2.5">
                <span className="rounded bg-secondary px-1.5 py-0.5 text-[11px] font-semibold uppercase">
                  {version.id}
                </span>
                {version.label}
              </span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                {version.live ? <span className="text-success">LIVE</span> : null}
                {version.count ?? ''}
              </span>
            </div>
          ))}
        </nav>

        <nav className="flex flex-col gap-1">
          <p className="px-2.5 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">V5 · Combos</p>
          <div className={ITEM_CLASS}>
            <span>Elements</span>
            <span className="text-xs text-muted-foreground">{VERSIONS.find((v) => v.id === 'v5')?.count}</span>
          </div>
          <div className={ITEM_CLASS}>
            <span>Changes</span>
            <span className="text-xs text-muted-foreground">{BOARD_ITEMS.length}</span>
          </div>
          <div className={cn(ITEM_CLASS, 'bg-accent font-medium')}>Board</div>
        </nav>

        <nav className="flex flex-col gap-1">
          <p className="px-2.5 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Status</p>
          {STATUS_COLUMNS.map((status) => (
            <div key={status.id} className={ITEM_CLASS}>
              <span className="flex items-center gap-2.5">
                <span className={cn('size-2 rounded-full', status.dot)} />
                {status.label}
              </span>
              <span className="text-xs text-muted-foreground">{statusCounts[status.id] ?? 0}</span>
            </div>
          ))}
        </nav>

        <nav className="flex flex-col gap-1">
          <p className="px-2.5 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Area</p>
          {AREA_ORDER.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setArea((current) => (current === name ? null : name))}
              aria-pressed={area === name}
              className={cn(ITEM_CLASS, 'w-full text-left', area === name && 'bg-accent font-medium')}
            >
              <span>{name}</span>
              <span className="text-xs text-muted-foreground">{areaCounts[name] ?? 0}</span>
            </button>
          ))}
        </nav>

        <p className="mt-auto text-xs text-muted-foreground">
          Every change gets a DS id. Press / to search.
        </p>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <div className="flex items-baseline gap-2">
            <h1 className="text-base font-semibold">Board</h1>
            <span className="text-sm text-muted-foreground">· V5{area ? ` · ${area}` : ''}</span>
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search id, title, area, file"
              aria-label="Search changes"
              className="h-9 pl-9"
            />
          </div>
        </header>

        <div className="flex min-h-0 flex-1 gap-4 overflow-x-auto p-6">
          {STATUS_COLUMNS.map((column) => {
            const items = byStatus(column.id)
            return (
              <section key={column.id} className="flex min-h-0 w-72 shrink-0 flex-col gap-3">
                <header className="flex items-center gap-2 px-1">
                  <span className={cn('size-2 rounded-full', column.dot)} />
                  <h2 className="text-sm font-medium">{column.label}</h2>
                  <span className="text-sm text-muted-foreground">{items.length}</span>
                </header>
                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto rounded-lg bg-secondary p-2">
                  {items.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border px-3 py-8 text-center text-sm text-muted-foreground">
                      Nothing here
                    </div>
                  ) : (
                    items.map((item) => <BoardCard key={item.id} item={item} />)
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </main>
    </div>
  )
}

function BoardCard({ item }: { item: BoardItem }) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3 shadow-sm">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-mono">{item.id}</span>
        <span>{item.date}</span>
      </div>
      <h3 className="text-sm font-medium leading-snug">{item.title}</h3>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="rounded bg-accent px-1.5 py-0.5 text-foreground">{item.area}</span>
        {item.links > 0 ? (
          <span className="flex items-center gap-1">
            <Link2 className="size-3" />
            {item.links}
          </span>
        ) : null}
      </div>
    </article>
  )
}
