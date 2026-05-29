import BackgroundMap from '@/assets/background/background-03.png';
import { SectionSubTitle, SectionTitle } from '@/components/ui';
import { ResponsiveContainer } from '@/components/layout';
import { ContactForm } from '../forms/contact-form';
import { Icon } from '@iconify-icon/react';

export function GetStartedNow() {
    return (
        <div className="relative w-full bg-white">
            <ResponsiveContainer anchor="get-started-now">
                <div className="grid w-full grid-cols-1 gap-12 py-24 lg:grid-cols-2 lg:gap-20">
                    {/* Left Column */}
                    <div className="flex flex-col justify-start">
                        <SectionSubTitle className="text-primary mb-6 text-xs font-bold tracking-[0.2em] uppercase">
                            GET STARTED NOW
                        </SectionSubTitle>

                        {/* Short blue divider line */}
                        <div className="bg-primary mb-12 h-[2px] w-12"></div>

                        {/* Mobile Text */}
                        <div className="block lg:hidden">
                            <SectionTitle
                                mainText={"Let's talk about\nyour project."}
                                highlightText={"We're ready."}
                                classNames={{
                                    mainText:
                                        'whitespace-pre-line text-[40px] leading-[1.1] font-bold mb-2',
                                    highlight:
                                        'text-primary whitespace-pre-line text-[32px] leading-[1.2] font-medium',
                                }}
                            />
                            <p className="text-text-default mt-6 pr-8 text-[15px] leading-relaxed font-medium">
                                Tell us a few details and we'll get back to you
                                personally to discuss your needs.
                            </p>
                        </div>

                        {/* Desktop Text */}
                        <div className="hidden lg:block">
                            <SectionTitle
                                mainText={"Let's talk about\nyour project."}
                                highlightText={
                                    "You bring the challenge.\nWe'll build the solution."
                                }
                                classNames={{
                                    mainText:
                                        'whitespace-pre-line text-[48px] font-bold mb-4',
                                    highlight:
                                        'text-primary whitespace-pre-line text-[32px] leading-normal font-medium',
                                }}
                            />

                            <div className="mt-12 space-y-4">
                                <p className="text-text-default text-[20px] font-medium">
                                    Independent.
                                </p>
                                <p className="text-text-default text-[20px] font-medium">
                                    Resilient.
                                </p>
                                <p className="text-text-default text-[20px] font-medium">
                                    Connected.
                                </p>
                            </div>

                            <div className="my-10 w-full max-w-[280px] border-t border-gray-200"></div>

                            <p className="text-text-subdued max-w-md text-[14px] leading-relaxed font-medium">
                                We partner with forward-thinking organisations
                                <br />
                                to design, secure and operate critical
                                infrastructure
                                <br />
                                that keeps everything running.
                            </p>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col justify-start">
                        <ContactForm />
                    </div>
                </div>
            </ResponsiveContainer>

            {/* Map Section */}
            <div className="relative w-full overflow-hidden border-t border-gray-100 bg-[#f8f9fa] py-8 lg:mt-8 lg:py-16">
                <div
                    className="pointer-events-none absolute inset-0 hidden lg:block"
                    style={{
                        backgroundImage: `url(${BackgroundMap})`,
                        backgroundPosition: 'center',
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                    }}
                ></div>

                <ResponsiveContainer>
                    {/* Desktop Map Layout */}
                    <div className="relative hidden flex-row items-center justify-between lg:flex">
                        {/* Line connecting the points (Desktop only) */}
                        <div className="absolute top-[28px] right-8 left-8 -z-10 h-[1px] bg-gray-300"></div>

                        {/* Brussels */}
                        <div className="flex flex-col">
                            <p className="text-text-default mb-4 text-[14px] font-bold">
                                BRUSSELS
                            </p>
                            <div className="bg-primary mb-4 h-2.5 w-2.5 rounded-full"></div>
                            <p className="text-text-subdued mb-1 text-[13px] font-medium">
                                Liège Factory — R&D Lab
                            </p>
                            <a
                                href="tel:+3243784517"
                                className="text-primary text-[13px] font-medium hover:underline"
                            >
                                +32 4 378 45 17
                            </a>
                        </div>

                        {/* Paris */}
                        <div className="flex flex-col items-center">
                            <p className="text-text-default mb-4 text-[14px] font-bold">
                                PARIS
                            </p>
                            <div className="bg-primary mb-4 h-2.5 w-2.5 rounded-full"></div>
                            <p className="text-text-subdued mb-1 text-[13px] font-medium">
                                Showroom
                            </p>
                            <a
                                href="tel:+33184162629"
                                className="text-primary text-[13px] font-medium hover:underline"
                            >
                                +33 1 84 16 26 29
                            </a>
                        </div>

                        {/* Luxembourg */}
                        <div className="flex flex-col items-center">
                            <p className="text-text-default mb-4 text-[14px] font-bold">
                                LUXEMBOURG
                            </p>
                            <div className="bg-primary mb-4 h-2.5 w-2.5 rounded-full"></div>
                            <p className="text-text-subdued mb-1 text-[13px] font-medium">
                                Showroom
                            </p>
                            <p className="text-primary text-[13px] font-medium">
                                Coming soon
                            </p>
                        </div>

                        {/* Zurich */}
                        <div className="flex flex-col items-end">
                            <p className="text-text-default mb-4 text-[14px] font-bold">
                                ZURICH
                            </p>
                            <div className="bg-primary mb-4 h-2.5 w-2.5 rounded-full"></div>
                            <p className="text-text-subdued mb-1 text-[13px] font-medium">
                                Showroom
                            </p>
                            <p className="text-primary text-[13px] font-medium">
                                Coming soon
                            </p>
                        </div>
                    </div>

                    {/* Mobile Map Layout */}
                    <div className="mt-8 flex w-full flex-col divide-y divide-gray-200 lg:hidden">
                        {/* BRUSSELS */}
                        <div className="flex items-center justify-between py-6">
                            <div className="flex flex-col">
                                <p className="text-text-default mb-1 text-[15px] font-bold">
                                    BRUSSELS
                                </p>
                                <p className="text-text-subdued text-[13px] font-medium">
                                    Liège Factory - R&D Lab
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href="tel:+3243784517"
                                    className="text-primary text-[14px] font-medium"
                                >
                                    +32 4 378 45 17
                                </a>
                                <Icon
                                    icon="lucide:chevron-right"
                                    className="text-primary text-xl"
                                />
                            </div>
                        </div>

                        {/* PARIS */}
                        <div className="flex items-center justify-between py-6">
                            <div className="flex flex-col">
                                <p className="text-text-default mb-1 text-[15px] font-bold">
                                    PARIS
                                </p>
                                <p className="text-text-subdued text-[13px] font-medium">
                                    Showroom
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href="tel:+33184162629"
                                    className="text-primary text-[14px] font-medium"
                                >
                                    +33 1 84 16 26 29
                                </a>
                                <Icon
                                    icon="lucide:chevron-right"
                                    className="text-primary text-xl"
                                />
                            </div>
                        </div>

                        {/* LUXEMBOURG */}
                        <div className="flex items-center justify-between py-6">
                            <div className="flex flex-col">
                                <p className="text-text-default mb-1 text-[15px] font-bold">
                                    LUXEMBOURG
                                </p>
                                <p className="text-text-subdued text-[13px] font-medium">
                                    Showroom
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-primary text-[14px] font-medium">
                                    Coming soon
                                </span>
                                <Icon
                                    icon="lucide:chevron-right"
                                    className="text-primary text-xl"
                                />
                            </div>
                        </div>

                        {/* ZURICH */}
                        <div className="flex items-center justify-between py-6">
                            <div className="flex flex-col">
                                <p className="text-text-default mb-1 text-[15px] font-bold">
                                    ZURICH
                                </p>
                                <p className="text-text-subdued text-[13px] font-medium">
                                    Showroom
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-primary text-[14px] font-medium">
                                    Coming soon
                                </span>
                                <Icon
                                    icon="lucide:chevron-right"
                                    className="text-primary text-xl"
                                />
                            </div>
                        </div>
                    </div>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
