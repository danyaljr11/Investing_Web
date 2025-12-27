import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.projects': 'Projects',
    'nav.customers': 'Our Customers',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact Us',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    
    // Landing Page
    'landing.hero.title': 'Invest Smarter, Grow Faster',
    'landing.hero.subtitle': 'Join thousands of investors earning daily returns with our proven investment packs. Start with as little as 100 USDT and watch your wealth grow.',
    'landing.hero.getStarted': 'Get Started Now',
    'landing.hero.learnMore': 'Learn More',
    
    // Stats
    'stats.totalInvested': 'Total Invested',
    'stats.activeInvestors': 'Active Investors',
    'stats.paidReturns': 'Paid in Returns',
    
    // Investment Packs
    'packs.title': 'Investment Packs',
    'packs.starter': 'Starter Pack',
    'packs.professional': 'Professional Pack',
    'packs.premium': 'Premium Pack',
    'packs.elite': 'Elite Pack',
    'packs.minInvestment': 'Min Investment',
    'packs.dailyReturn': 'Daily Return',
    'packs.period': 'Period',
    'packs.days': 'days',
    'packs.selectPack': 'Select Pack',
    'packs.currentPack': 'Current Pack',
    
    // Referral Packs
    'referral.title': 'Referral Rewards Program',
    'referral.subtitle': 'Earn amazing bonuses by referring friends',
    'referral.yourProgress': 'Your Progress',
    'referral.activeReferrals': 'Active Referrals',
    'referral.totalEarned': 'Total Earned',
    'referral.commission': 'Commission Rate',
    'referral.requiredReferrals': 'Required Referrals',
    'referral.bonus': 'Bonus Reward',
    'referral.claim': 'Claim Bonus',
    'referral.claimed': 'Claimed',
    'referral.locked': 'Locked',
    'referral.pack1': 'Bronze Pack',
    'referral.pack2': 'Silver Pack',
    'referral.pack3': 'Gold Pack',
    'referral.pack4': 'VIP Pack',
    'referral.note': 'Note: Referrals must invest in a pack to count',
    
    // Dashboard
    'dashboard.balance': 'Available Balance',
    'dashboard.investment': 'Active Investment',
    'dashboard.earnings': 'Total Earnings',
    'dashboard.referrals': 'Referrals',
    'dashboard.moneyGrowth': 'Your Money Growth',
    'dashboard.trackEarnings': 'Track your earnings over time',
    'dashboard.daily': 'Daily',
    'dashboard.weekly': 'Weekly',
    'dashboard.monthly': 'Monthly',
    'dashboard.totalEarned': 'Total Earned',
    'dashboard.average': 'Average per',
    'dashboard.growthRate': 'Growth Rate',
    'dashboard.perDay': 'Per day',
    
    // Messaging System
    'messages.title': 'Custom Offers',
    'messages.createOffer': 'Create New Offer',
    'messages.selectUser': 'Select User',
    'messages.selectPlatform': 'Select Platform',
    'messages.platform.facebook': 'Facebook',
    'messages.platform.instagram': 'Instagram',
    'messages.platform.youtube': 'YouTube',
    'messages.offerTitle': 'Offer Title',
    'messages.message': 'Message',
    'messages.reward': 'Reward',
    'messages.actionLabel': 'Action Button Label',
    'messages.sendOffer': 'Send Offer to User',
    'messages.status.pending': 'Pending',
    'messages.status.accepted': 'Accepted',
    'messages.status.declined': 'Declined',
    'messages.status.submitted': 'Link Submitted',
    'messages.submitLink': 'Submit Post/Video Link',
    'messages.linkPlaceholder': 'Paste your post or video link here',
    'messages.submit': 'Submit for Review',
    'messages.awaitingReview': 'Awaiting Admin Review',
    
    // Transactions
    'transactions.deposit': 'Deposit',
    'transactions.withdraw': 'Withdraw',
    'transactions.amount': 'Amount',
    'transactions.status': 'Status',
    'transactions.date': 'Date',
    
    // Buttons
    'button.cancel': 'Cancel',
    'button.save': 'Save',
    'button.delete': 'Delete',
    'button.approve': 'Approve',
    'button.reject': 'Reject',
    'button.submit': 'Submit',
    'button.back': 'Back',
    'button.next': 'Next',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.usdt': 'USDT',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.projects': 'المشاريع',
    'nav.customers': 'عملاؤنا',
    'nav.reviews': 'التقييمات',
    'nav.contact': 'اتصل بنا',
    'nav.login': 'تسجيل الدخول',
    'nav.signup': 'إنشاء حساب',
    
    // Landing Page
    'landing.hero.title': 'استثمر بذكاء، انمُ أسرع',
    'landing.hero.subtitle': 'انضم إلى آلاف المستثمرين الذين يحققون عوائد يومية مع باقات الاستثمار المضمونة. ابدأ بـ 100 دولار فقط وشاهد ثروتك تنمو.',
    'landing.hero.getStarted': 'ابدأ الآن',
    'landing.hero.learnMore': 'اعرف المزيد',
    
    // Stats
    'stats.totalInvested': 'إجمالي الاستثمارات',
    'stats.activeInvestors': 'المستثمرون النشطون',
    'stats.paidReturns': 'العوائد المدفوعة',
    
    // Investment Packs
    'packs.title': 'باقات الاستثمار',
    'packs.starter': 'الباقة الأساسية',
    'packs.professional': 'الباقة الاحترافية',
    'packs.premium': 'الباقة المميزة',
    'packs.elite': 'الباقة الخاصة',
    'packs.minInvestment': 'الحد الأدنى',
    'packs.dailyReturn': 'العائد اليومي',
    'packs.period': 'المدة',
    'packs.days': 'يوم',
    'packs.selectPack': 'اختر الباقة',
    'packs.currentPack': 'الباقة الحالية',
    
    // Referral Packs
    'referral.title': 'برنامج مكافآت الإحالة',
    'referral.subtitle': 'احصل على مكافآت رائعة بإحالة الأصدقاء',
    'referral.yourProgress': 'تقدمك',
    'referral.activeReferrals': 'الإحالات النشطة',
    'referral.totalEarned': 'إجمالي الأرباح',
    'referral.commission': 'نسبة العمولة',
    'referral.requiredReferrals': 'الإحالات المطلوبة',
    'referral.bonus': 'مكافأة إضافية',
    'referral.claim': 'اطلب المكافأة',
    'referral.claimed': 'تم الحصول عليها',
    'referral.locked': 'مقفلة',
    'referral.pack1': 'الباقة البرونزية',
    'referral.pack2': 'الباقة الفضية',
    'referral.pack3': 'الباقة الذهبية',
    'referral.pack4': 'باقة VIP',
    'referral.note': 'ملاحظة: يجب على الإحالات الاستثمار في باقة لتُحتسب',
    
    // Dashboard
    'dashboard.balance': 'الرصيد المتاح',
    'dashboard.investment': 'الاستثمار النشط',
    'dashboard.earnings': 'إجمالي الأرباح',
    'dashboard.referrals': 'الإحالات',
    'dashboard.moneyGrowth': 'نمو أموالك',
    'dashboard.trackEarnings': 'تتبع أرباحك عبر الوقت',
    'dashboard.daily': 'يومي',
    'dashboard.weekly': 'أسبوعي',
    'dashboard.monthly': 'شهري',
    'dashboard.totalEarned': 'إجمالي المكتسب',
    'dashboard.average': 'المتوسط لكل',
    'dashboard.growthRate': 'معدل النمو',
    'dashboard.perDay': 'في اليوم',
    
    // Messaging System
    'messages.title': 'العروض المخصصة',
    'messages.createOffer': 'إنشاء عرض جديد',
    'messages.selectUser': 'اختر المستخدم',
    'messages.selectPlatform': 'اختر المنصة',
    'messages.platform.facebook': 'فيسبوك',
    'messages.platform.instagram': 'إنستغرام',
    'messages.platform.youtube': 'يوتيوب',
    'messages.offerTitle': 'عنوان العرض',
    'messages.message': 'الرسالة',
    'messages.reward': 'المكافأة',
    'messages.actionLabel': 'نص زر الإجراء',
    'messages.sendOffer': 'إرسال العرض للمستخدم',
    'messages.status.pending': 'قيد الانتظار',
    'messages.status.accepted': 'مقبول',
    'messages.status.declined': 'مرفوض',
    'messages.status.submitted': 'تم إرسال الرابط',
    'messages.submitLink': 'إرسال رابط المنشور/الفيديو',
    'messages.linkPlaceholder': 'الصق رابط المنشور أو الفيديو هنا',
    'messages.submit': 'إرسال للمراجعة',
    'messages.awaitingReview': 'في انتظار موافقة المشرف',
    
    // Transactions
    'transactions.deposit': 'إيداع',
    'transactions.withdraw': 'سحب',
    'transactions.amount': 'المبلغ',
    'transactions.status': 'الحالة',
    'transactions.date': 'التاريخ',
    
    // Buttons
    'button.cancel': 'إلغاء',
    'button.save': 'حفظ',
    'button.delete': 'حذف',
    'button.approve': 'موافقة',
    'button.reject': 'رفض',
    'button.submit': 'إرسال',
    'button.back': 'رجوع',
    'button.next': 'التالي',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'خطأ',
    'common.success': 'نجاح',
    'common.usdt': 'دولار',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
