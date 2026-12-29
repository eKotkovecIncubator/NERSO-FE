'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';
import flagUnitedKingdom from '@/shared/assets/icons/Flag United Kingdom.svg';
import flagRussia from '@/shared/assets/icons/Flag Russia.svg';
import bellIcon from '@/shared/assets/icons/Outline bell.svg';
import { Button } from '@/shared/ui/button/Button';
import { Icon } from '@/shared/ui/icon/Icon';
import { SelectBox, type SelectProps } from '@/shared/ui/select-box';
import styles from './Header.module.css';

const languageOptions = [
    { value: 'English', label: 'English', icon: flagUnitedKingdom, iconType: 'image' as const },
    { value: 'Русский', label: 'Русский', icon: flagRussia },
];

export type HeaderProps = {
    isAuthenticated?: boolean;
    onSignUp?: ComponentProps<typeof Button>['onClick'];
    onLogIn?: ComponentProps<typeof Button>['onClick'];
    onNotificationsClick?: ComponentProps<'button'>['onClick'];
    language?: string;
    onLanguageChange?: SelectProps['onValueChange'];
    className?: string;
};

export function Header({
    isAuthenticated = false,
    onSignUp,
    onLogIn,
    onNotificationsClick,
    language = 'English',
    onLanguageChange,
    className,
}: HeaderProps) {
    const classNames = [styles.header, className].filter(Boolean).join(' ');

    return (
        <header className={classNames}>
            <Link className={styles.logo} href="/" aria-label="Nerso home">
                NERSO
            </Link>

            <div className={styles.actions}>
                {!isAuthenticated && (
                    <div className={styles.authActions}>
                        <Button className={styles.authButton} variant="primary" onClick={onSignUp}>
                            Sign up
                        </Button>
                        <Button className={styles.authButton} variant="text" onClick={onLogIn}>
                            Log in
                        </Button>
                    </div>
                )}

                {isAuthenticated && (
                    <button
                        className={styles.iconButton}
                        type="button"
                        aria-label="Notifications"
                        onClick={onNotificationsClick}
                    >
                        <Icon src={bellIcon} size={24} />
                    </button>
                )}
                <SelectBox
                    className={styles.languageSelect}
                    options={languageOptions}
                    placeholder="Language"
                    defaultValue={language}
                    width="clamp(142px, 12.75vw, 163px)"
                    onValueChange={onLanguageChange}
                />
            </div>
        </header>
    );
}
