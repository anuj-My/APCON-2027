export const conference = {
  name: "APCON 2027",
  title: "75th Annual Conference of IAPM and IAP-ID",
  city: "Agra, India",
  startDate: "2027-12-01",
  endDate: "2027-12-05",
  get dates() {
    const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    return format.formatRange(new Date(this.startDate), new Date(this.endDate));
  },
  dateStatus: "Proposed",
};

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Scientific programme", "#programme"],
  ["Abstracts", "#abstracts"],
  ["Registration", "#registration"],
  ["Visit Agra", "#agra"],
  ["Contact", "/contact"],
];

export function siteNavigation(onContact = false) {
  return navigation.map(([name, href]) => ({
    name,
    href: onContact && href.startsWith("#") ? "/" + href : href,
  }));
}
