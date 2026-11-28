import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import Logo from "@/components/layout/logo"
import ProductImages from "@/components/shop/product-images"
import { SHOP_PRODUCTS } from "@/components/shop/products"
import { pageMetadata } from "@/libs/seo"
import type { LocaleParamsProps } from "@/libs/slug-params"
import "./shop.scss"

export async function generateMetadata({ params }: LocaleParamsProps): Promise<Metadata> {
  const { locale } = await params
  const [t, tFooter] = await Promise.all([
    getTranslations({ locale, namespace: "shop" }),
    getTranslations({ locale, namespace: "footer" }),
  ])
  return pageMetadata({
    locale,
    pathname: "/shop",
    // The heading already carries "#play14"; the site title adds it again.
    title: tFooter("shop"),
    description: t("description"),
  })
}

export default async function ShopPage() {
  const [t, tCommon] = await Promise.all([getTranslations("shop"), getTranslations("common")])

  return (
    <div className="shop-page">
      <header className="shop-header">
        <h1>
          {t.rich("title", {
            logo: () => (
              <Logo alt="#play14" width={162} height={54} className="shop-title-logo" priority />
            ),
          })}
        </h1>
        <p>{t("description")}</p>
      </header>

      <section className="shop-content">
        <ul className="shop-grid">
          {SHOP_PRODUCTS.map((product) => {
            const name = t(`products.${product.id}.name`)
            return (
              <li key={product.id} className="shop-card">
                <ProductImages
                  images={product.images}
                  name={name}
                  labels={{ front: t("front"), back: t("back") }}
                  groupLabel={t("chooseView", { name })}
                />
                <div className="shop-card-info">
                  <h2>{name}</h2>
                  <p>{t(`products.${product.id}.description`)}</p>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="default-btn shop-card-button"
                    aria-label={`${t("buy")} – ${name} (${tCommon("opensInNewTab")})`}
                  >
                    <i className="bx bx-cart" aria-hidden="true" />
                    {t("buy")}
                    <span />
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="shop-note">{t("note")}</p>
      </section>
    </div>
  )
}
