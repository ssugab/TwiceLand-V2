import { useState } from 'react'
import MemberCard from './MembersCard'
import { useMembers } from '../../hooks/useMembers'

export default function MembersGrid() {
    const [subUnit, setSubUnit] = useState('')
    const { data: members, loading, error } = useMembers(subUnit ? { sub_unit: subUnit } : {})

    if (loading) return <p className="py-16 text-center text-offwhite/60">Loading…</p>
    if (error) return <p className="py-16 text-center text-red-400">Gagal memuat.</p>

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16">
            <div className="mb-10">
                <h1 className="text-4xl md:text-5xl font-heading text-offwhite mb-2">All Members</h1>
                <p className="text-sm text-offwhite/60">Nine individuals, one legacy.</p>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
                {['', 'MISAMO'].map((unit) => (
                    <button
                        key={unit || 'all'}
                        onClick={() => setSubUnit(unit)}
                        className={`px-4 py-1.5 rounded-full text-xs font-heading border transition-all
              ${subUnit === unit
                                ? 'bg-accent text-matteblack border-accent'
                                : 'bg-white/5 text-offwhite/70 border-white/20 hover:border-accent'}`}
                    >
                        {unit || 'All Members'}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {members?.map((m) => (
                    <MemberCard key={m.id} member={m} variant="grid" />
                ))}
            </div>
        </section>
    )
}