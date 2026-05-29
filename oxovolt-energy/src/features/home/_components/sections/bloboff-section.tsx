import { Button } from '@/components/ui';
import { ResponsiveContainer } from '@/components/layout';
import { Icon } from '@iconify-icon/react';

export const BloboffSection = () => {
    return (
        <ResponsiveContainer fillScreen anchor="bloboff">
            <div className="flex w-full flex-col justify-center gap-12 py-16 lg:gap-16 lg:py-24 items-center">
                
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8">
                    <h2 className="text-text-default text-[48px] font-bold leading-tight mb-6">
                        Your data. Your rules.
                    </h2>
                    <p className="text-text-subdued text-[20px] font-medium">
                        Two sovereign ecosystems. For total control.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-0 w-full relative">
                    
                    {/* Vertical Separator for Desktop */}
                    <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-gray-200 -translate-x-1/2"></div>
                    
                    {/* Left Column - BLOBOFF */}
                    <div className="flex flex-col items-center text-center lg:pr-16">
                        <div className="mb-6 flex flex-col items-center gap-4">
                            <h3 className="text-text-default text-[32px] font-bold tracking-tight">
                                BLOB<span className="text-primary">OFF</span>
                            </h3>
                            <p className="text-text-subdued text-[16px] font-medium">
                                Personal sovereign cloud
                            </p>
                        </div>

                        <div className="h-[2px] w-8 bg-primary mb-12 opacity-50"></div>

                        <h4 className="text-text-default text-[24px] font-bold leading-snug mb-8 whitespace-pre-line">
                            {"OFF by design.\nAlways accessible."}
                        </h4>

                        <p className="text-text-subdued text-[15px] font-medium leading-relaxed max-w-sm mb-12 h-[60px]">
                            Your data stays off most of the time
                            <br />
                            (less than 1% exposed) instead of 99.9%.
                        </p>

                        <Button
                            variant="outlinedBox"
                            className="w-full max-w-xs justify-between font-bold tracking-widest text-primary border-primary text-[13px] h-12"
                            endContent={<Icon icon="lucide:arrow-right" className="text-xl" />}
                        >
                            MY BLOBOFF
                        </Button>
                    </div>

                    {/* Right Column - OXOVAULT */}
                    <div className="flex flex-col items-center text-center lg:pl-16">
                        <div className="mb-6 flex flex-col items-center gap-4">
                            <h3 className="text-text-default text-[32px] font-bold tracking-tight">
                                OXO<span className="text-primary">VAULT</span>
                            </h3>
                            <p className="text-text-subdued text-[16px] font-medium">
                                Professional sovereign vault
                            </p>
                        </div>

                        <div className="h-[2px] w-8 bg-primary mb-12 opacity-50"></div>

                        <h4 className="text-text-default text-[24px] font-bold leading-snug mb-8 whitespace-pre-line">
                            {"Secure. Resilient.\nBuilt for your practice."}
                        </h4>

                        <p className="text-text-subdued text-[15px] font-medium leading-relaxed max-w-sm mb-12 h-[60px]">
                            Protect your critical data,
                            <br />
                            ensure business continuity and stay in full control.
                        </p>

                        <Button
                            variant="outlinedBox"
                            className="w-full max-w-xs justify-between font-bold tracking-widest text-primary border-primary text-[13px] h-12"
                            endContent={<Icon icon="lucide:arrow-right" className="text-xl" />}
                        >
                            BUSINESS VAULT
                        </Button>
                    </div>
                </div>
            </div>
        </ResponsiveContainer>
    );
};
