$(document).ready(function() {

    function calculateGST() {
        const amount = parseFloat($("#amount").val());
        const gstRate = parseFloat($("#gst-rate").val());

        if (isNaN(amount) || amount <= 0) {
            $("#actual-amount").text("0.00");
            $("#gst-amount").text("0.00");
            $("#total-amount").text("0.00");
            return;
        }

        const gstAmount = amount * (gstRate / 100);
        const totalAmount = amount + gstAmount;

        $("#actual-amount").text(amount.toFixed(2));
        $("#gst-amount").text(gstAmount.toFixed(2));
        $("#total-amount").text(totalAmount.toFixed(2));
    }

    // Recalculate when amount or GST rate changes
    $("#amount, #gst-rate").change(function() {
        calculateGST();
    });

    // Reset button functionality
    $("#reset-btn").click(function() {
        $("#amount").val("20000");
        $("#gst-rate").val("3");
        calculateGST();
    });

    // Initial calculation
    calculateGST();
});
