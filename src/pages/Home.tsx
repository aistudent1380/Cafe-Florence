import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { SubCategoryId } from '../data/categories';
import type { MenuItem } from '../data/menuItems';
import { useMenuFilters } from '../hooks/useMenuFilters';
import { useOrderCart } from '../hooks/useOrderCart';
import { useReservations } from '../hooks/useReservations';
import { useUserProfile } from '../hooks/useUserProfile';
import { formatPersianNumber } from '../utils/persian';
import { AboutSection } from '../components/AboutSection';
import { CombosSection } from '../components/CombosSection';
import { Footer, type FooterQuickFilter } from '../components/Footer';
import { Gallery } from '../components/Gallery';
import { Hero } from '../components/Hero';
import { MenuTabs } from '../components/MenuTabs';
import { Navbar } from '../components/Navbar';
import { OrderDrawer } from '../components/OrderDrawer';
import { ProductGrid } from '../components/ProductGrid';
import { ProductModal } from '../components/ProductModal';
import { ProfileDrawer } from '../components/ProfileDrawer';
import { ReservationSection } from '../components/ReservationSection';
import { ReviewsAndLocationSection } from '../components/ReviewsAndLocationSection';

export const Home: React.FC = () => {
  const {
    mainTab,
    filteredItems,
    selectMainTab,
    selectSubCategory,
    setTemperature,
    setProductType,
    resetAllFilters,
  } = useMenuFilters();

  const {
    cartItems,
    totalCount,
    totalPrice,
    getItemQuantity,
    getCartKeyQuantity,
    getComboQuantity,
    addItem,
    addCombo,
    updateQuantity,
    removeItem,
    clearCart,
  } = useOrderCart();

  const {
    profile,
    orderHistory,
    updateProfile,
    addOrderRecord,
    clearOrderHistory,
  } = useUserProfile();

  const {
    reservations,
    createReservation,
    cancelReservation,
  } = useReservations();

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleSelectCategoryLink = (sub: SubCategoryId) => {
    selectSubCategory(sub);
  };

  const handleFooterQuickFilter = (filter: FooterQuickFilter) => {
    if (filter === 'all_menu') {
      resetAllFilters();
    } else if (filter === 'drinks') {
      selectSubCategory('all');
      selectMainTab('drinks');
      setTemperature('all');
      setProductType('all');
    } else if (filter === 'coffee_hot_cold') {
      selectSubCategory('all');
      selectMainTab('drinks');
      setTemperature('all');
      setProductType('caffeinated');
    } else if (filter === 'cold_coffee') {
      selectSubCategory('cold_coffee');
    } else if (filter === 'cheesecake') {
      selectSubCategory('cheesecake');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="florence-grain min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar
        onSelectCategoryLink={handleSelectCategoryLink}
        onOpenCart={() => setCartOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        cartCount={totalCount}
        hasProfileName={Boolean(profile.fullName)}
      />

      <main>
        <Hero
          onExploreMenu={(targetTab) => {
            selectSubCategory('all');
            setTemperature('all');
            setProductType('all');
            if (targetTab) {
              selectMainTab(targetTab);
            }
            scrollToSection('menu-section');
          }}
          onExploreAbout={() => scrollToSection('about-section')}
        />

        {/* Digital Menu Section */}
        <section id="menu-section" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            {/* Section Title */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="mb-3 flex items-center justify-center text-sm text-[var(--accent-active)]">
                <span
                  dir="ltr"
                  className="font-editorial-en text-sm font-medium tracking-[0.18em] text-[var(--accent-active)] sm:text-[15px]"
                >
                  Digital Menu
                </span>
              </div>

              <h2 className="font-display-fa text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                منوی اختصاصی فلورانس
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] font-medium text-[var(--text-secondary)] sm:text-base">
                از عطر قهوه تازه تا طعم لطیف چیزکیک؛ انتخاب لحظه بعدی با شماست.
              </p>

              {/* Three Clear Tabs: Full Menu, Drinks & Cheesecakes */}
              <MenuTabs
                activeTab={mainTab}
                onSelectTab={(tab) => {
                  selectSubCategory('all');
                  setTemperature('all');
                  setProductType('all');
                  selectMainTab(tab);
                }}
              />
            </motion.div>

            {/* Full-Width Menu Product Grid */}
            <div className="mt-8 lg:mt-10">
              <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <p className="text-sm font-semibold text-[var(--text-secondary)]" aria-live="polite">
                  <span className="font-bold tabular-nums text-[var(--text-primary)]">
                    {formatPersianNumber(filteredItems.length)}
                  </span>{' '}
                  محصول
                </p>
              </div>

              <ProductGrid
                items={filteredItems}
                onSelectItem={setSelectedItem}
                getItemQuantity={getItemQuantity}
                onAddToCart={addItem}
                onUpdateQuantity={updateQuantity}
                onResetFilters={resetAllFilters}
              />
            </div>
          </div>
        </section>

        <CombosSection
          getComboQuantity={getComboQuantity}
          onAddCombo={addCombo}
          onUpdateQuantity={updateQuantity}
        />

        <ReservationSection
          profile={profile}
          reservations={reservations}
          onCreateReservation={createReservation}
          onCancelReservation={cancelReservation}
        />

        <AboutSection />

        <ReviewsAndLocationSection />

        <Gallery />
      </main>

      <Footer
        onSelectCategoryLink={handleSelectCategoryLink}
        onQuickFilter={handleFooterQuickFilter}
      />

      <ProductModal
        item={selectedItem}
        getCartKeyQuantity={getCartKeyQuantity}
        onAddToCart={addItem}
        onUpdateQuantity={updateQuantity}
        onOpenCart={() => setCartOpen(true)}
        onClose={() => setSelectedItem(null)}
      />

      <OrderDrawer
        isOpen={cartOpen}
        cartItems={cartItems}
        totalCount={totalCount}
        totalPrice={totalPrice}
        defaultTableNumber={profile.favoriteTable}
        defaultNote={profile.notes}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        onOrderConfirmed={addOrderRecord}
        onExploreMenu={() => scrollToSection('menu-section')}
      />

      <ProfileDrawer
        isOpen={profileOpen}
        profile={profile}
        orderHistory={orderHistory}
        reservations={reservations}
        onClose={() => setProfileOpen(false)}
        onSaveProfile={updateProfile}
        onClearHistory={clearOrderHistory}
        onCancelReservation={cancelReservation}
        onGoToReservation={() => scrollToSection('reservation-section')}
        onExploreMenu={() => scrollToSection('menu-section')}
      />
    </div>
  );
};
