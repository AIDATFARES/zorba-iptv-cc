import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zorba IPTV Devices: Firestick, Smart TV, MAG, Phone & PC';
const description =
  'Zorba IPTV, the best IPTV subscription, runs on Firestick, Samsung and LG TV, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac, in up to 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Every device that plays Zorba IPTV"
        lead="Zorba IPTV runs inside player apps, so nearly any recent TV, streaming stick, set-top box, phone, tablet or computer can use it. Find your device below, see which store carries its player and open the matching [install guide](/installation/). One plan covers all the devices you own, and the screen count sets how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Do not see your device? Anything that can run a player which reads Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read{' '}
            <Link href="/support/getting-started/#login-types">the article on IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Tell the [team](/contact/) what is plugged into your TV and we suggest the easiest route. The [login types article](/support/getting-started/#login-types) compares the options too."
        primary={{ href: '/installation/', label: 'Browse the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
