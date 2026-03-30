'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

import cn from '@/designs/utils/cn';
import Dropdown from '@/packages/components/base/Floatings/Dropdown';
import { AppThemes } from '@/packages/libs/AppTheme/constants';
import useAppTheme from '@/packages/libs/AppTheme/useAppTheme';
import { getThemeIcon, getThemeLabel, themeOptions } from '@/packages/libs/AppTheme/utils';
import useLangugage from '@/packages/libs/I18n/i18n.client';

export default function AppThemeSelector() {
  const router = useRouter();
  const language = useLangugage();
  const { appTheme, setTheme, isSystemDark } = useAppTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const systemStateLabel = useMemo(() => {
    if (language === 'cn') {
      return isSystemDark ? '深色' : '浅色';
    }
    return isSystemDark ? 'Dark' : 'Light';
  }, [isSystemDark, language]);

  /**
   * Handle theme change from dropdown
   * @param newTheme - Selected theme
   */
  const handleThemeChange = (newTheme: string) => {
    if (newTheme === appTheme) {
      setIsDropdownOpen(false);
      return;
    }

    setTheme(newTheme as AppThemes);
    setIsDropdownOpen(false);
    router.refresh();
  };

  const CurrentIcon = getThemeIcon(appTheme);

  return (
    <Dropdown
      liquidGlass
      open={isDropdownOpen}
      onOpenChange={setIsDropdownOpen}
      trigger={
        <>
          <CurrentIcon className="w-4 h-4" />
          <span className="hidden sm:inline">{getThemeLabel(appTheme, language)}</span>
        </>
      }
    >
      {themeOptions.map((option) => {
        const isActive = option.value === appTheme;
        const IconComponent = option.icon;

        return (
          <li key={option.value}>
            <button
              onClick={() => handleThemeChange(option.value)}
              className={cn([
                'flex items-center gap-3 transition-all duration-300',
                'cursor-pointer hover:bg-white/35 hover:shadow-primary',
                isActive && [
                  'opacity-60 pointer-events-none cursor-not-allowed',
                  'active cursor-default bg-white text-black font-semibold',
                  'border-l-4 border-primary/75 shadow-lg shadow-white/20'
                ]
              ])}
              disabled={isActive}
            >
              <IconComponent
                className={cn([
                  'w-4 h-4 transition-all duration-300',
                  isActive ? 'text-base-content drop-shadow-sm' : 'text-current'
                ])}
              />
              <span>{getThemeLabel(option.value, language)}</span>
              {option.value === AppThemes.SYSTEM && (
                <span className="text-xs opacity-60 ml-auto">
                  ({systemStateLabel})
                </span>
              )}
            </button>
          </li>
        );
      })}
    </Dropdown>
  );
}
