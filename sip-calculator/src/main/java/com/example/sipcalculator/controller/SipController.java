package com.example.sipcalculator.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class SipController {

    public static class SipRequest {
        public double monthlyInvestment;
        public double annualRatePercent;
        public int years;

        public SipRequest() {}
    }

    @PostMapping(path = "/sip", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> calculateSip(@RequestBody SipRequest req) {
        double P = req.monthlyInvestment;
        double r = req.annualRatePercent / 100.0 / 12.0; // monthly rate
        int n = req.years * 12;

        double futureValue;
        if (r == 0) {
            futureValue = P * n;
        } else {
            futureValue = P * (Math.pow(1 + r, n) - 1) / r * (1 + r);
        }
        double totalInvested = P * n;
        double returnsAmount = futureValue - totalInvested;

        Map<String, Object> res = new HashMap<>();
        res.put("monthlyInvestment", P);
        res.put("annualRatePercent", req.annualRatePercent);
        res.put("years", req.years);
        res.put("totalInvested", round(totalInvested));
        res.put("futureValue", round(futureValue));
        res.put("returns", round(returnsAmount));
        return res;
    }

    private double round(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
}
