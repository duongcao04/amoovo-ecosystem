import {
    FieldError,
    Input,
    Label,
    Spinner,
    TextArea,
    TextField,
    toast,
} from '@heroui/react';
import { postGoogleSheet } from '../../actions/post-google-sheet';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '../../../../components/ui';
import { cn } from '@/lib';
import z from 'zod';

const contactSchemas = z.object({
    fullname: z.string().optional(),
    email: z.string().optional(),
    phoneNumber: z.string().optional(),
    subject: z.string().optional(),
    message: z.string().optional(),
});
export type TContactFormValues = z.infer<typeof contactSchemas>;

export const ContactForm = ({ className }: { className?: string }) => {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<TContactFormValues>({
        defaultValues: {
            email: '',
            fullname: '',
            message: '',
            phoneNumber: '',
        },
        resolver: zodResolver(contactSchemas),
    });

    const onSubmit = async (values: TContactFormValues) => {
        await postGoogleSheet(values)
            .then(() => {
                toast.success('Submit successful', {
                    description:
                        'Thank you! Your message has been sent successfully. We will get back to you soon.',
                });
            })
            .catch((error) => {
                toast.danger('Something went wrong!', {
                    description: JSON.stringify(error),
                });
            });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn('flex flex-col gap-6', className)}
        >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Controller
                    control={control}
                    name="fullname"
                    render={({ field }) => {
                        return (
                            <TextField
                                name="fullname"
                                isInvalid={!!errors.fullname}
                                className="flex flex-col gap-2"
                                isDisabled={isSubmitting}
                            >
                                <Label className="text-text-default text-[13px] font-bold">
                                    Full name{' '}
                                    <span className="text-text-subdued font-normal">
                                        (optional)
                                    </span>
                                </Label>
                                <Input
                                    name="fullName"
                                    value={field.value}
                                    onChange={field.onChange}
                                    className="bg-white"
                                />
                                {!!errors.fullname && (
                                    <FieldError>
                                        {errors.fullname.message}
                                    </FieldError>
                                )}
                            </TextField>
                        );
                    }}
                />

                <Controller
                    control={control}
                    name="email"
                    render={({ field }) => {
                        return (
                            <TextField
                                name="email"
                                isInvalid={!!errors.email}
                                className="flex flex-col gap-2"
                                isDisabled={isSubmitting}
                            >
                                <Label className="text-text-default text-[13px] font-bold">
                                    Email{' '}
                                    <span className="text-text-subdued font-normal">
                                        (optional)
                                    </span>
                                </Label>
                                <Input
                                    name="email"
                                    value={field.value}
                                    onChange={field.onChange}
                                    className="bg-white"
                                />
                                {!!errors.email && (
                                    <FieldError>
                                        {errors.email.message}
                                    </FieldError>
                                )}
                            </TextField>
                        );
                    }}
                />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Controller
                    control={control}
                    name="phoneNumber"
                    render={({ field }) => {
                        return (
                            <TextField
                                name="phoneNumber"
                                isInvalid={!!errors.phoneNumber}
                                className="flex flex-col gap-2"
                                isDisabled={isSubmitting}
                            >
                                <Label className="text-text-default text-[13px] font-bold">
                                    Phone number{' '}
                                    <span className="text-text-subdued font-normal">
                                        (optional)
                                    </span>
                                </Label>
                                <Input
                                    name="phoneNumber"
                                    type="tel"
                                    value={field.value}
                                    onChange={field.onChange}
                                    className="bg-white"
                                />
                                {!!errors.phoneNumber && (
                                    <FieldError>
                                        {errors.phoneNumber.message}
                                    </FieldError>
                                )}
                            </TextField>
                        );
                    }}
                />

                <Controller
                    control={control}
                    name="subject"
                    render={({ field }) => {
                        return (
                            <TextField
                                name="subject"
                                isInvalid={!!errors.subject}
                                className="flex flex-col gap-2"
                                isDisabled={isSubmitting}
                            >
                                <Label className="text-text-default text-[13px] font-bold">
                                    Subject{' '}
                                    <span className="text-text-subdued font-normal">
                                        (optional)
                                    </span>
                                </Label>
                                <Input
                                    name="subject"
                                    value={field.value}
                                    onChange={field.onChange}
                                    className="bg-white"
                                />
                                {!!errors.subject && (
                                    <FieldError>
                                        {errors.subject.message}
                                    </FieldError>
                                )}
                            </TextField>
                        );
                    }}
                />
            </div>

            <Controller
                control={control}
                name="message"
                render={({ field }) => {
                    return (
                        <TextField
                            name="message"
                            isInvalid={!!errors.message}
                            className="flex flex-col gap-2"
                            isDisabled={isSubmitting}
                        >
                            <Label className="text-text-default text-[13px] font-bold">
                                Your message{' '}
                                <span className="text-text-subdued font-normal">
                                    (optional)
                                </span>
                            </Label>
                            <TextArea
                                name="message"
                                placeholder={`You can leave this blank and simply add your contact details\nand/or a brief summary of your request.\n\nShort on time or tired of filling out the same info?\nShare what you want, the minimum is fine —\nwe'll take care of the rest within 8 days.`}
                                rows={8}
                                value={field.value}
                                onChange={field.onChange}
                            />
                            {!!errors.message && (
                                <FieldError>
                                    {errors.message.message}
                                </FieldError>
                            )}
                        </TextField>
                    );
                }}
            />

            <Button
                type="submit"
                variant="bordered"
                isDisabled={isSubmitting}
                className="mt-2 h-14 w-full lg:w-fit border-primary text-primary font-bold tracking-wide uppercase px-8 rounded-sm"
                isLoading={isSubmitting}
                endContent={<span className="text-xl ml-2 font-light">→</span>}
            >
                CONTACT ME TO DISCUSS MY PROJECT
            </Button>

            {/* Mobile Bottom Text */}
            <div className="mt-8 flex flex-col items-center text-center lg:hidden">
                <p className="text-text-default text-[13px] leading-relaxed font-semibold">
                    Your energy stays on. Your data stays protected. Your
                    business stays connected.
                    <br />
                    Our daily goal is to follow you.
                </p>
                <div className="bg-primary mt-6 h-[2px] w-10"></div>
            </div>

            {/* Desktop Bottom Text */}
            <div className="mt-8 hidden items-center gap-12 lg:flex">
                <div className="flex flex-col">
                    <p className="text-text-default text-[13px] font-medium">
                        Average response time:
                    </p>
                    <p className="text-primary text-[14px] font-bold">
                        3 business days.
                    </p>
                </div>
                <div className="h-10 w-[1px] bg-gray-300"></div>
                <div className="flex flex-col">
                    <p className="text-text-default text-[13px] font-medium">
                        Maximum commitment:
                    </p>
                    <p className="text-primary text-[14px] font-bold">
                        8 business days.
                    </p>
                </div>
            </div>
        </form>
    );
};
