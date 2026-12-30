define(["moment", "lodash"], function (moment, _) {
    const rupiah = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    });

    return {
        /* 40000 -> "Rp 40.000" */
        price(amount) {
            if (!_.isFinite(amount)) return "-";
            return rupiah.format(amount).replace(/\u00a0/g, " ");
        },
        /* 152 -> "2h 32m" */
        runtime(minutes) {
            if (!_.isFinite(minutes) || minutes <= 0) return "-";
            const h = Math.floor(minutes / 60);
            const m = minutes % 60;
            return [h ? `${h}h` : "", m ? `${m}m` : ""].filter(Boolean).join(" ");
        },
        /* "Tue, 22 Dec" */
        shortDate(value) {
            return moment(value).format("ddd, D MMM");
        },
        /* "22 December 2026" */
        longDate(value) {
            return moment(value).format("D MMMM YYYY");
        },
        /* "19:30" */
        time(value) {
            return moment(value).format("HH:mm");
        },
        /* "Baqi" -> "B" */
        initial(name) {
            return _.upperFirst(_.trim(name || "?").charAt(0));
        },
        moment,
    };
});
