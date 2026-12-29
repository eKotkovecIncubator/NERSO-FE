'use client';

import { Select as BaseSelect } from '@base-ui/react/select';
import Image from 'next/image';
import arrowDownIcon from '../../assets/icons/arrow-ios-Down-outline.svg';
import styles from './Select-box.module.css';
import { Icon, type IconSource } from '@/shared/ui/icon/Icon';

export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
    icon?: IconSource;
    iconType?: 'mask' | 'image';
}

export interface SelectProps {
    options: SelectOption[];
    defaultValue?: string | null;
    placeholder?: string;
    disabled?: boolean;
    label?: string;
    value?: string | null;
    onValueChange?: (value: string | null) => void;
    className?: string;
    width?: number | string;
}

export function SelectBox({
    options,
    placeholder = 'Select-box',
    defaultValue,
    disabled = false,
    label,
    value,
    onValueChange,
    className,
    width,
}: SelectProps) {
    const selectedOption = (selectedValue: string | null) =>
        options.find((option) => option.value === selectedValue);

    return (
        <BaseSelect.Root
            items={options}
            defaultValue={defaultValue ?? null}
            disabled={disabled}
            value={value}
            onValueChange={onValueChange}
        >
            {label && <BaseSelect.Label className={styles.label}>{label}</BaseSelect.Label>}

            <BaseSelect.Trigger
                className={[styles.trigger, className].filter(Boolean).join(' ')}
                style={width ? { width } : undefined}
            >
                <span className={styles.sizer} aria-hidden="true">
                    {options.map((option) => (
                        <span key={option.value} className={styles.sizerOption}>
                            {option.icon && <OptionIcon option={option} />}
                            <span>{option.label}</span>
                        </span>
                    ))}
                </span>
                <BaseSelect.Value className={styles.value} placeholder={placeholder}>
                    {(selectedValue: string | null) => {
                        const option = selectedOption(selectedValue);

                        return (
                            <>
                                {option?.icon && <OptionIcon option={option} />}
                                <span>{option?.label ?? placeholder}</span>
                            </>
                        );
                    }}
                </BaseSelect.Value>
                <BaseSelect.Icon className={styles.icon}>
                    <Icon size={16} src={arrowDownIcon} />
                </BaseSelect.Icon>
            </BaseSelect.Trigger>

            <BaseSelect.Portal>
                <BaseSelect.Positioner
                    className={styles.positioner}
                    sideOffset={0}
                    alignItemWithTrigger={false}
                    style={width ? { width } : undefined}
                >
                    <BaseSelect.Popup className={styles.popup}>
                        <BaseSelect.List className={styles.list}>
                            {options.map((option) => (
                                <BaseSelect.Item
                                    key={option.value}
                                    value={option.value}
                                    disabled={option.disabled}
                                    className={styles.item}
                                >
                                    {option.icon && <OptionIcon option={option} />}
                                    <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                                </BaseSelect.Item>
                            ))}
                        </BaseSelect.List>
                    </BaseSelect.Popup>
                </BaseSelect.Positioner>
            </BaseSelect.Portal>
        </BaseSelect.Root>
    );
}

function OptionIcon({ option }: { option: SelectOption }) {
    if (!option.icon) {
        return null;
    }

    const source = typeof option.icon === 'string' ? option.icon : option.icon.src;

    if (option.iconType !== 'mask') {
        return <Image src={source} alt="" width={20} height={20} />;
    }

    return <Icon src={option.icon} size={20} />;
}
