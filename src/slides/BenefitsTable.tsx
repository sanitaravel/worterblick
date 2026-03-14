import { Check, X, HelpCircle } from 'lucide-react';

type NavProps = { onUp: () => void; onDown: () => void };

export default function BenefitsTable(_: NavProps) {
    const rows = [
        'Customizable learning journey',
        'Unlimited mistakes',
        'Long repetitive drills',
        'Utilizing FOMO',
        'Better than scrolling',
    ];

    const worterblick = ['yes', 'yes', 'no', 'no', 'yes'];
    const otherApps = ['no', 'no', 'yes', 'yes', 'question'];

    return (
        <section style={{ background: '#F2619C' }} className="w-full h-full flex flex-col items-center justify-center p-12">
            <h1
                className="text-center"
                style={{
                    color: '#FFFFF9',
                    textAlign: 'center',
                    fontFamily: 'Outfit',
                    fontSize: 'clamp(2rem, 8vw, 7.5rem)',
                    fontStyle: 'normal',
                    fontWeight: 800,
                    lineHeight: '85%',
                    letterSpacing: '-0.15rem',
                }}
            >
                Future of language lessons
            </h1>

            <div className="mt-10 overflow-x-auto w-full" style={{ maxWidth: 900 }}>
                <table className="w-full table-fixed rounded-lg" style={{ borderCollapse: 'collapse', minWidth: 600 }}>
                    <thead>
                        <tr>
                            {(() => {
                                const border = '#FFFBA2';
                                const thCommon: any = { background: '#F2619C', borderTop: 'none', borderBottom: `1px solid ${border}` };
                                return (
                                    <>
                                        <th className="py-4 sm:py-6 px-4 sm:px-8 text-center" style={{ ...thCommon, borderLeft: 'none', borderRight: `1px solid ${border}` }}>
                                            <span style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: '#FFFFF9' }}>Key Insights</span>
                                        </th>
                                        <th className="py-4 sm:py-6 px-4 sm:px-8 text-center" style={{ ...thCommon, borderLeft: 'none', borderRight: `1px solid ${border}` }}>
                                            <span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: '#FFFFF9' }}>Wörterblick</span>
                                        </th>
                                        <th className="py-4 sm:py-6 px-4 sm:px-8 text-center" style={{ ...thCommon, borderLeft: 'none', borderRight: 'none' }}>
                                            <span style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: '#FFFFF9' }}>Other Apps</span>
                                        </th>
                                    </>
                                );
                            })()}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((label, rowIdx) => {
                            const border = '#FFFFF9';
                            const isFirstRow = rowIdx === 0;
                            return (
                                <tr key={label}>
                                    <td
                                        className="py-4 sm:py-6 px-4 sm:px-8 text-center align-middle"
                                        style={{
                                            color: '#FFFFF9',
                                            fontFamily: 'Outfit',
                                            fontSize: 'clamp(1rem, 2.2vw, 1.5rem)',
                                            borderLeft: 'none',
                                            borderRight: `1px solid ${border}`,
                                            borderTop: isFirstRow ? 'none' : `1px solid ${border}`,
                                            borderBottom: 'none',
                                        }}
                                    >
                                        {label}
                                    </td>
                                    <td
                                        className="py-4 sm:py-6 px-4 sm:px-8 text-center align-middle"
                                        style={{ borderLeft: 'none', borderRight: `1px solid ${border}`, borderTop: isFirstRow ? 'none' : `1px solid ${border}`, borderBottom: 'none' }}
                                    >
                                        <div className="flex items-center justify-center">
                                            {worterblick[rowIdx] === 'yes' ? (
                                                <Check size={24} color={border} strokeWidth={3} className="block" />
                                            ) : (
                                                <X size={24} color={border} strokeWidth={3} className="block" />
                                            )}
                                        </div>
                                    </td>
                                    <td
                                        className="py-4 sm:py-6 px-4 sm:px-8 text-center align-middle"
                                        style={{ borderLeft: 'none', borderRight: 'none', borderTop: isFirstRow ? 'none' : `1px solid ${border}`, borderBottom: 'none' }}
                                    >
                                        <div className="flex items-center justify-center">
                                            {otherApps[rowIdx] === 'yes' ? (
                                                <Check size={24} color={border} strokeWidth={3} className="block" />
                                            ) : otherApps[rowIdx] === 'no' ? (
                                                <X size={24} color={border} strokeWidth={3} className="block" />
                                            ) : (
                                                <HelpCircle size={24} color={border} strokeWidth={3} className="block" />
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
