import { LuSparkles } from "react-icons/lu";
import { AccentIcon } from "@/app/components/layout/AccentIcon";
import { MeshGlowBackdrop } from "@/app/components/layout/MeshGlowBackdrop";
import { HomepageHeroProfileImage } from "@/app/components/homepage/HomepageHeroProfileImage";
import { HeroScene } from "@/app/components/homepage/heroScene/HeroScene";
import { InteractiveLink } from "@/app/components/content/InteractiveLink";
import { homepageHeroCopyConfiguration } from "@/app/config/homepageConfiguration";
import { homepageSectionAnchorConfiguration } from "@/app/config/homepageSectionAnchorConfiguration";
import {
  editorialGradientTitlePolicy,
  homepageAnchoredSectionScrollMarginPolicy,
  homepageHeroPolicy,
} from "@/app/constants/policy";
import { BodyText, Heading } from "@/design-system/tokens/Typography";

export function HeroSection() {
  return (
    <section
      id={homepageSectionAnchorConfiguration.homeSectionDomId}
      data-test="homepage-section"
      className={[
        homepageHeroPolicy.heroSectionSpacingClassName,
        homepageAnchoredSectionScrollMarginPolicy.scrollMarginTopClassName,
      ].join(" ")}
    >
      <div
        data-hero-scene-track
        className={homepageHeroPolicy.heroSceneTrackClassName}
      >
        <MeshGlowBackdrop
          backdrop={<HeroScene />}
          className={[
            "px-2 py-5 narrowPhoneUp:px-4 narrowPhoneUp:py-6 sm:px-8 sm:py-8",
            homepageHeroPolicy.heroSceneShellClassName,
          ].join(" ")}
        >
          <div data-hero-copy className={homepageHeroPolicy.heroCopyFadeClassName}>
            <div className={homepageHeroPolicy.heroImageWrapperClassName}>
              <HomepageHeroProfileImage />
            </div>
            <div className={homepageHeroPolicy.heroTitleStackClassName}>
              <AccentIcon icon={LuSparkles} size={24} />
              <div
                className={[
                  homepageHeroPolicy.heroTextContrastPanelClassName,
                  homepageHeroPolicy.heroTextWrapperClassName,
                  homepageHeroPolicy.heroTextAlignmentClassName,
                  homepageHeroPolicy.heroTextStackSpacingClassName,
                ].join(" ")}
              >
                <Heading
                  level="h1"
                  className={editorialGradientTitlePolicy.gradientTextClassName}
                >
                  {homepageHeroCopyConfiguration.headline}
                </Heading>
                {homepageHeroCopyConfiguration.descriptionLines.map(
                  (descriptionLine) => (
                    <BodyText
                      key={descriptionLine}
                      className="mx-auto max-w-prose text-textSecondary"
                    >
                      {descriptionLine}
                    </BodyText>
                  ),
                )}
              </div>
              <InteractiveLink
                variant="primary"
                href={`#${homepageSectionAnchorConfiguration.projectsSectionDomId}`}
              >
                View work
              </InteractiveLink>
            </div>
          </div>
        </MeshGlowBackdrop>
      </div>
    </section>
  );
}
