package com.nasa.dashboard.shared.time;

import com.nasa.dashboard.shared.error.InvalidRequestException;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public record DateRange(LocalDate start, LocalDate end) {

    public DateRange {
        if (end.isBefore(start)) {
            throw new InvalidRequestException("End date must not be before start date");
        }
    }

    public DateRange requireMaxLength(int maxDays) {
        if (lengthInDays() > maxDays) {
            throw new InvalidRequestException("Date range must not exceed " + maxDays + " days");
        }
        return this;
    }

    public long lengthInDays() {
        return ChronoUnit.DAYS.between(start, end) + 1;
    }
}
