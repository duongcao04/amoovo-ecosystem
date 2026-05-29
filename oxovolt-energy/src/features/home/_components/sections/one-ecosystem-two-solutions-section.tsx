import { ResponsiveContainer } from '@/components/layout';
import { SectionTitle, Button } from '@/components/ui';
import { Icon } from '@iconify-icon/react';

const kameleoFeatures = [
    {
        title: 'Built for any environment',
        desc: 'Indoor or outdoor. Rain, dust, humidity, salt air, heat and freezing temperatures.',
    },
    {
        title: 'Maximum power in minimal space',
        desc: 'High energy density compact design.',
    },
    {
        title: 'Ultra silent operation',
        desc: 'Near-silent immersion architecture. No distracting fan noise.',
    },
    {
        title: 'Premium architectural design',
        desc: 'Monolithic appearance for high-end integration.',
    },
    {
        title: 'Continuous high-load performance',
        desc: 'Designed for sustained heavy usage. Powers the entire building, 24/7.',
    },
    {
        title: 'Engineered for maximum continuity and long-term resilience',
        desc: 'Extreme reliability for mission-critical continuity.',
    },
    {
        title: 'Zero thermal runaway propagation',
        desc: 'Immersion-cooled architecture for maximum safety.',
    },
    {
        title: 'HVAC thermal recycling ready',
        desc: 'Recovered heat reusable through HVAC systems.',
    },
];

const loopxcellFeatures = [
    {
        title: 'Designed for everyday environments',
        desc: 'Ideal for premium homes, offices and professional indoor spaces.',
    },
    {
        title: 'Easy integration',
        desc: 'Flexible dimensions and practical installation.',
    },
    {
        title: 'Quiet hybrid cooling',
        desc: 'Low-noise hybrid air cooling (~40 dB).',
    },
    {
        title: 'Economic architecture',
        desc: 'Optimized balance between performance and accessibility.',
    },
    {
        title: 'Daily peak-load ready',
        desc: 'Handles intensive daily usage and peak moments efficiently.',
    },
    {
        title: 'Clean modern design',
        desc: 'Elegant minimalist appearance for residential integration.',
    },
    {
        title: 'Standard thermal management',
        desc: 'Hybrid semi-passive air cooling architecture.',
    },
    {
        title: 'Built for clean indoor environments',
        desc: 'Not designed for aggressive salty, dusty or extreme outdoor conditions.',
    },
];

const createRows = (features: { title: string; desc: string }[]) => {
    const rows = [];
    for (let i = 0; i < features.length; i += 2) {
        rows.push([features[i], features[i + 1]]);
    }
    return rows;
};

export const OneEcosystemTwoSolutionsSection = () => {
    const kameleoRows = createRows(kameleoFeatures);
    const loopxcellRows = createRows(loopxcellFeatures);

    return (
        <ResponsiveContainer fillScreen anchor="one-ecosystem">
            <div className="flex flex-col items-center py-16 lg:py-24">
                {/* Header */}
                <div className="mb-16 flex flex-col items-center text-center lg:mb-24">
                    <div className="mb-6 flex flex-col items-center gap-2 lg:flex-row lg:gap-3">
                        <h2 className="text-text-default text-[40px] leading-tight font-bold lg:text-[64px]">
                            One ecosystem.
                        </h2>
                        <h2 className="text-primary text-[40px] leading-tight font-bold lg:text-[64px]">
                            Two solutions.
                        </h2>
                    </div>
                    <p className="text-text-default text-[11px] font-bold tracking-[0.2em] uppercase lg:text-[14px]">
                        TWO BATTERIES.{' '}
                        <span className="text-primary">ONE PURPOSE.</span> TOTAL
                        ENERGY FREEDOM.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="relative grid w-full grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-0">
                    {/* Center Vertical Divider (Desktop Only) */}
                    <div className="absolute top-0 bottom-0 left-1/2 hidden w-[1px] -translate-x-1/2 bg-gray-200 lg:block"></div>

                    {/* Left Column: Kameleo */}
                    <div className="flex w-full flex-col gap-10 lg:flex-row lg:pr-16">
                        {/* Image Placeholder */}
                        <div className="order-1 flex w-full shrink-0 justify-center lg:order-1 lg:w-[260px]">
                            <div className="flex aspect-[1/2] w-2/3 items-center justify-center rounded-[24px] border border-dashed border-gray-300 p-4 lg:w-full">
                                <img
                                    src="/images/kameleo.png"
                                    alt="Kameleo"
                                    className="h-auto w-full object-contain"
                                    onError={(e) =>
                                        (e.currentTarget.style.display = 'none')
                                    }
                                />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="order-2 flex flex-1 flex-col lg:order-2">
                            <div className="mb-6 flex flex-col">
                                <h3 className="text-text-default mb-2 text-[32px] leading-none font-bold lg:text-[40px]">
                                    KAMELEO
                                </h3>
                                <p className="text-primary text-[16px] font-bold tracking-widest uppercase lg:text-[20px]">
                                    SERIES
                                </p>
                            </div>

                            <div className="mb-8 flex w-full flex-col border-t border-gray-200">
                                {kameleoRows.map((row, rowIndex) => (
                                    <div
                                        key={rowIndex}
                                        className="grid grid-cols-2 gap-x-6 border-b border-gray-200 py-6"
                                    >
                                        {row.map((f, i) => (
                                            <div
                                                key={i}
                                                className="flex flex-col"
                                            >
                                                <p className="text-primary mb-2 pr-2 text-[11px] leading-snug font-bold lg:text-[12px]">
                                                    {f.title}
                                                </p>
                                                <p className="text-text-default pr-2 text-[11px] leading-relaxed font-medium">
                                                    {f.desc}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto flex justify-center lg:justify-center">
                                {/* Desktop Button */}
                                <Button
                                    variant="outlinedBox"
                                    className="text-primary border-primary hidden w-[260px] justify-center rounded px-8 py-6 text-[13px] font-bold tracking-widest lg:flex"
                                    endContent={
                                        <Icon
                                            icon="lucide:arrow-down"
                                            className="ml-2 text-lg"
                                        />
                                    }
                                >
                                    DISCOVER THE SERIES
                                </Button>
                                {/* Mobile Button */}
                                <Button
                                    variant="outlinedBox"
                                    className="text-primary border-primary flex w-full max-w-[320px] justify-center rounded px-8 py-6 text-[13px] font-bold tracking-widest lg:hidden"
                                >
                                    DATASHEET & OPTIONS
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: LoopXcell */}
                    <div className="flex w-full flex-col gap-10 lg:flex-row lg:pl-16">
                        {/* Text Content */}
                        <div className="order-2 flex flex-1 flex-col lg:order-1">
                            <div className="mb-6 flex flex-col">
                                <h3 className="text-text-default mb-2 text-[32px] leading-none font-bold lg:text-[40px]">
                                    LOOPXCELL
                                </h3>
                                <p className="text-primary text-[16px] font-bold tracking-widest uppercase lg:text-[20px]">
                                    SERIES
                                </p>
                            </div>

                            <div className="mb-8 flex w-full flex-col border-t border-gray-200">
                                {loopxcellRows.map((row, rowIndex) => (
                                    <div
                                        key={rowIndex}
                                        className="grid grid-cols-2 gap-x-6 border-b border-gray-200 py-6"
                                    >
                                        {row.map((f, i) => (
                                            <div
                                                key={i}
                                                className="flex flex-col"
                                            >
                                                <p className="text-primary mb-2 pr-2 text-[11px] leading-snug font-bold lg:text-[12px]">
                                                    {f.title}
                                                </p>
                                                <p className="text-text-default pr-2 text-[11px] leading-relaxed font-medium">
                                                    {f.desc}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto flex justify-center lg:justify-center">
                                {/* Desktop Button */}
                                <Button
                                    variant="outlinedBox"
                                    className="text-primary border-primary hidden w-[260px] justify-center rounded px-8 py-6 text-[13px] font-bold tracking-widest lg:flex"
                                    endContent={
                                        <Icon
                                            icon="lucide:arrow-down"
                                            className="ml-2 text-lg"
                                        />
                                    }
                                >
                                    DISCOVER THE SERIES
                                </Button>
                                {/* Mobile Button */}
                                <Button
                                    variant="outlinedBox"
                                    className="text-primary border-primary flex w-full max-w-[320px] justify-center rounded px-8 py-6 text-[13px] font-bold tracking-widest lg:hidden"
                                >
                                    DATASHEET & OPTIONS
                                </Button>
                            </div>
                        </div>

                        {/* Image Placeholder */}
                        <div className="order-1 flex w-full shrink-0 justify-center lg:order-2 lg:w-[260px]">
                            <div className="flex aspect-[1/2] w-2/3 items-center justify-center rounded-[24px] border border-dashed border-gray-300 p-4 lg:w-full">
                                <img
                                    src="/images/loopxcell.png"
                                    alt="LoopXcell"
                                    className="h-auto w-full object-contain"
                                    onError={(e) =>
                                        (e.currentTarget.style.display = 'none')
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ResponsiveContainer>
    );
};
